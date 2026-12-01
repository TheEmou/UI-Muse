import { useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, X } from 'lucide-react'
import { variantFamilyLabels } from '@/types'
import { componentMap, namingOf } from '@/data/components'
import { variantMap, variantsOf } from '@/data/variants'
import { interactionCategoryLabels, interactionMap, interactionsForComponent } from '@/data/interactions'
import { pagePatternMap } from '@/data/patterns'
import { categoryMap, complexityLabels, platformLabels } from '@/data/categories'
import { PreviewThumb } from '@/components/preview/PreviewThumb'
import { InteractionDemo } from '@/components/preview/InteractionDemo'
import type { PreviewDevice } from '@/components/preview/device'
import type { FocusItem } from './types'

interface DetailDrawerProps {
  item: FocusItem | null
  styleId: string
  device: PreviewDevice
  onClose: () => void
  /** 抽屉内部跳转（点关联变体 / 关联交互 / 页面组件） */
  onOpenDetail: (item: FocusItem) => void
}

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="border-t border-line px-4 py-3">
    <p className="label-xs">{title}</p>
    <div className="mt-1.5">{children}</div>
  </section>
)

const Lines = ({ items }: { items: string[] }) => (
  <ul className="space-y-1">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-1.5 text-[11.5px] leading-5 text-muted">
        <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent/70" />
        {item}
      </li>
    ))}
  </ul>
)

const Field = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="flex items-start justify-between gap-3 py-1">
    <span className="shrink-0 text-[10.5px] text-faint">{label}</span>
    <span className="text-right text-[11.5px] leading-5 text-ink">{value}</span>
  </div>
)

const Chips = ({ items, tone = 'line' }: { items: string[]; tone?: 'line' | 'accent' }) => (
  <div className="flex flex-wrap gap-1">
    {items.filter(Boolean).map((item) => (
      <span
        key={item}
        className={
          tone === 'accent'
            ? 'rounded border border-accent/30 bg-accent-soft/50 px-1.5 py-0.5 text-[10px] text-accent'
            : 'rounded border border-line px-1.5 py-0.5 text-[10px] text-muted'
        }
      >
        {item}
      </span>
    ))}
  </div>
)

/** 右侧「完整说明」抽屉：不离开向导，已选状态不丢 */
export function DetailDrawer({ item, styleId, device, onClose, onOpenDetail }: DetailDrawerProps) {
  const open = Boolean(item)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [open, onClose])

  const content = useMemo(() => {
    if (!item) return null

    if (item.kind === 'component') {
      const component = componentMap[item.id]
      if (!component) return null
      const variants = variantsOf(component.id)
      const related = interactionsForComponent(component.id)
      const naming = namingOf(component).filter((row) => row.status !== 'unknown').slice(0, 6)
      return {
        kindLabel: '组件',
        title: component.name,
        subtitle: `${component.nameCn} · ${categoryMap[component.category]?.name ?? component.category}`,
        preview: <PreviewThumb kind="component" id={component.id} styleId={styleId} device={device} />,
        href: `/component/${component.id}`,
        body: (
          <>
            <Section title="用途">
              <p className="text-[11.5px] leading-5 text-muted">{component.description}</p>
            </Section>
            <Section title="关键属性">
              <Field label="所属分类" value={categoryMap[component.category]?.name ?? '—'} />
              <Field
                label="二级分类"
                value={categoryMap[component.category]?.children.find((c) => c.id === component.subCategory)?.name ?? '通用'}
              />
              <Field label="组件层级" value={complexityLabels[component.complexity]} />
              <Field label="适用平台" value={component.platforms.map((p) => platformLabels[p]).join(' / ')} />
              <Field label="别名（不要使用）" value={component.aliases.join(' · ') || '—'} />
            </Section>
            {component.useCases.length > 0 && (
              <Section title="使用场景">
                <Lines items={component.useCases} />
              </Section>
            )}
            {component.anatomy?.length ? (
              <Section title="结构拆解">
                <Chips items={component.anatomy} />
              </Section>
            ) : null}
            <Section title={`形态变体（${variants.length}）`}>
              {variants.length ? (
                <div className="flex flex-wrap gap-1">
                  {variants.map((variant) => (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => onOpenDetail({ kind: 'variant', id: variant.id, componentId: component.id })}
                      className="rounded border border-line px-1.5 py-0.5 text-[10px] text-muted transition hover:border-accent/40 hover:text-accent"
                    >
                      {variant.name}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-[10.5px] text-faint">暂无形态变体，按默认做法实现。</p>
              )}
            </Section>
            <Section title={`常见交互（${related.length}）`}>
              {related.length ? (
                <div className="flex flex-wrap gap-1">
                  {related.map((action) => (
                    <button
                      key={action.id}
                      type="button"
                      onClick={() => onOpenDetail({ kind: 'interaction', id: action.id })}
                      className="rounded border border-line px-1.5 py-0.5 text-[10px] text-muted transition hover:border-accent/40 hover:text-accent"
                    >
                      {action.name}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-[10.5px] text-faint">该组件没有专属交互，可在其它可用交互里挑。</p>
              )}
            </Section>
            {naming.length > 0 && (
              <Section title="命名对照">
                {naming.map((row) => (
                  <div key={row.id} className="flex items-center justify-between gap-2 py-0.5">
                    <span className="text-[10.5px] text-faint">{row.label}</span>
                    <span className="flex items-center gap-1.5">
                      <code className="font-mono text-[11px] text-ink">{row.value}</code>
                      {row.absent ? (
                        <span className="text-[9px] text-faint">无对应</span>
                      ) : row.differs ? (
                        <span className="text-[9px] text-amber-600 dark:text-amber-400">差异</span>
                      ) : null}
                    </span>
                  </div>
                ))}
              </Section>
            )}
          </>
        ),
      }
    }

    if (item.kind === 'variant') {
      const target = variantMap[item.id]
      if (!target) return null
      const component = componentMap[target.componentId]
      return {
        kindLabel: `形态变体 · ${variantFamilyLabels[target.family].name}`,
        title: target.name,
        subtitle: `${component?.name ?? target.componentId} · ${target.nameEn}`,
        preview: <PreviewThumb kind="variant" id={target.id} styleId={styleId} device={device} />,
        href: `/variants?variant=${target.id}`,
        body: (
          <>
            <Section title="形态">
              <p className="text-[11.5px] leading-5 text-muted">{target.summary}</p>
            </Section>
            <Section title="关键属性">
              <Field label="变体家族" value={`${variantFamilyLabels[target.family].name}（${variantFamilyLabels[target.family].nameEn}）`} />
              <Field label="所属组件" value={component?.name ?? target.componentId} />
              <Field label="适用平台" value={target.platforms.map((p) => platformLabels[p]).join(' / ')} />
              <Field label="是否带动效" value={target.animated ? '是，切到该变体会播放演示' : '否'} />
            </Section>
            <Section title="特征">
              <Lines items={target.features} />
            </Section>
            <Section title="行为">
              <Lines items={target.behaviors} />
            </Section>
            {target.interactionId && interactionMap[target.interactionId] && (
              <Section title="关联交互">
                <button
                  type="button"
                  onClick={() => onOpenDetail({ kind: 'interaction', id: target.interactionId as string })}
                  className="inline-flex items-center gap-1 rounded border border-accent/30 bg-accent-soft/40 px-2 py-1 text-[11px] text-accent transition hover:bg-accent-soft"
                >
                  {interactionMap[target.interactionId].name}
                  <ArrowUpRight size={10} />
                </button>
                <p className="mt-1.5 text-[10.5px] leading-4 text-faint">
                  选中这个变体时会自动带入该交互，还可以继续叠加别的交互。
                </p>
              </Section>
            )}
          </>
        ),
      }
    }

    if (item.kind === 'interaction') {
      const action = interactionMap[item.id]
      if (!action) return null
      return {
        kindLabel: `交互模式 · ${interactionCategoryLabels[action.category]}`,
        title: action.name,
        subtitle: action.nameEn,
        preview: <InteractionDemo id={action.id} styleId={styleId} device={device} />,
        href: `/interactions?interaction=${action.id}`,
        body: (
          <>
            <Section title="触发与反馈">
              <p className="text-[11.5px] leading-5 text-muted">
                <span className="text-faint">触发 · </span>
                {action.trigger}
              </p>
              <p className="mt-1 text-[11.5px] leading-5 text-muted">
                <span className="text-faint">反馈 · </span>
                {action.behavior}
              </p>
              <p className="mt-1 text-[11.5px] leading-5 text-muted">
                <span className="text-faint">参数 · </span>
                {action.params}
              </p>
            </Section>
            <Section title="适用 / 避免">
              <Lines items={action.bestFor} />
              <p className="mt-1.5 rounded-lg border border-dashed border-line px-2 py-1.5 text-[10.5px] leading-4 text-faint">
                避免：{action.avoid}
              </p>
            </Section>
            <Section title="退出与无障碍">
              <Field label="取消方式" value={action.cancellation} />
              <Field label="键盘替代" value={action.keyboardAlternative} />
              <Field label="减弱动效" value={action.reducedMotion} />
            </Section>
            <Section title="可以在哪些组件上用">
              <Chips items={action.relatedComponentIds.map((id) => componentMap[id]?.name ?? id)} />
            </Section>
          </>
        ),
      }
    }

    const page = pagePatternMap[item.id]
    if (!page) return null
    return {
      kindLabel: '页面范式',
      title: page.name,
      subtitle: page.nameEn,
      preview: <PreviewThumb kind="pattern" id={page.id} styleId={styleId} device={device} />,
      href: `/patterns?pattern=${page.id}`,
      body: (
        <>
          <Section title="页面职责">
            <p className="text-[11.5px] leading-5 text-muted">{page.summary}</p>
          </Section>
          <Section title="布局结构">
            <p className="text-[11.5px] leading-5 text-muted">{page.layout}</p>
          </Section>
          <Section title={`典型组件（${page.componentIds.length}）`}>
            <div className="flex flex-wrap gap-1">
              {page.componentIds.map((id) => {
                const component = componentMap[id]
                if (!component) return null
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onOpenDetail({ kind: 'component', id })}
                    className="rounded border border-line px-1.5 py-0.5 text-[10px] text-muted transition hover:border-accent/40 hover:text-accent"
                  >
                    {component.name}
                  </button>
                )
              })}
            </div>
          </Section>
          <Section title="适用 / 避免">
            <Chips items={page.bestFor} />
            <p className="mt-1.5 rounded-lg border border-dashed border-line px-2 py-1.5 text-[10.5px] leading-4 text-faint">
              避免：{page.avoid}
            </p>
          </Section>
        </>
      ),
    }
  }, [item, styleId, device, onOpenDetail])

  if (!item || !content) return null
  const previewHeight =
    device === 'mobile' ? (item.kind === 'page' ? 'h-[400px]' : 'h-[230px]') : 'h-[210px]'

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="关闭完整说明"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/35 backdrop-blur-[1px]"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`${content.title} 完整说明`}
        className="relative flex h-full w-full max-w-[440px] flex-col border-l border-line bg-canvas shadow-2xl"
      >
        <header className="flex items-start gap-2 border-b border-line px-4 py-3">
          <div className="min-w-0 flex-1">
            <p className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-accent/80">
              {content.kindLabel}
            </p>
            <p className="mt-0.5 truncate text-[15px] font-semibold text-ink">{content.title}</p>
            <p className="truncate font-mono text-[10px] text-faint">{content.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line text-muted transition hover:text-ink"
          >
            <X size={14} />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className={`w-full overflow-hidden border-b border-line bg-canvas ${previewHeight}`}>
            {content.preview}
          </div>
          <div className="pb-1">{content.body}</div>
          <div className="px-4 py-3">
            <Link
              to={content.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[11px] text-faint transition hover:text-accent"
            >
              在新标签打开详情页（不影响当前选择） <ArrowUpRight size={10} />
            </Link>
          </div>
        </div>
      </aside>
    </div>
  )
}
