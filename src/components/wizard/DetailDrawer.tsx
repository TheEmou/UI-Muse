import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { ArrowUpRight, X } from 'lucide-react'
import { componentMap, namingOf } from '@/data/components'
import { variantMap, variantsOf } from '@/data/variants'
import { optionsOf } from '@/data/options'
import { interactionMap, interactionsForComponent } from '@/data/interactions'
import { pagePatternMap } from '@/data/patterns'
import { categoryMap } from '@/data/categories'
import { PreviewThumb } from '@/components/preview/PreviewThumb'
import { InteractionDemo } from '@/components/preview/InteractionDemo'
import { useI18n } from '@/i18n'
import { labelsFor, pickName } from '@/i18n/labels'
import type { PreviewDevice } from '@/components/preview/device'
import { usePresence } from '@/lib/usePresence'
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
  const { t, lang } = useI18n()
  const labels = labelsFor(lang)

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
      const options = optionsOf(component.id)
      const related = interactionsForComponent(component.id)
      const naming = namingOf(component).filter((row) => row.status !== 'unknown').slice(0, 6)
      const subCategory = categoryMap[component.category]?.children.find((c) => c.id === component.subCategory)
      return {
        kindLabel: t('drawer.kindComponent'),
        title: component.name,
        subtitle: `${lang === 'en' ? component.name : component.nameCn} · ${
          labels.category[component.category] ?? component.category
        }`,
        preview: <PreviewThumb kind="component" id={component.id} styleId={styleId} device={device} />,
        href: `/component/${component.id}`,
        body: (
          <>
            <Section title={t('drawer.secPurpose')}>
              <p className="text-[11.5px] leading-5 text-muted">{component.description}</p>
            </Section>
            <Section title={t('drawer.secKeyProps')}>
              <Field label={t('drawer.fieldCategory')} value={labels.category[component.category] ?? '—'} />
              <Field
                label={t('drawer.fieldSubCategory')}
                value={subCategory ? pickName(lang, subCategory) : t('detail.general')}
              />
              <Field label={t('drawer.fieldLevel')} value={labels.complexity[component.complexity]} />
              <Field
                label={t('drawer.fieldPlatforms')}
                value={component.platforms.map((p) => labels.platform[p]).join(' / ')}
              />
              {lang === 'zh' && (
                <Field label={t('drawer.fieldAliases')} value={component.aliases.join(' · ') || '—'} />
              )}
            </Section>
            {component.useCases.length > 0 && (
              <Section title={t('drawer.secUseCases')}>
                <Lines items={component.useCases} />
              </Section>
            )}
            {component.anatomy?.length ? (
              <Section title={t('drawer.secAnatomy')}>
                <Chips items={component.anatomy} />
              </Section>
            ) : null}
            <Section title={t('drawer.secShapeVariants', { n: variants.length })}>
              {variants.length ? (
                <div className="flex flex-wrap gap-1">
                  {variants.map((variant) => (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => onOpenDetail({ kind: 'variant', id: variant.id, componentId: component.id })}
                      className="rounded border border-line px-1.5 py-0.5 text-[10px] text-muted transition hover:border-accent/40 hover:text-accent"
                    >
                      {pickName(lang, variant)}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-[10.5px] text-faint">{t('drawer.noVariants')}</p>
              )}
            </Section>
            <Section title={t('drawer.secOptions', { n: options.length })}>
              {options.length ? (
                <div className="grid grid-cols-2 gap-1.5">
                  {options.map((option) => (
                    <div key={option.id} className="overflow-hidden rounded-lg border border-line">
                      <div className="h-[58px] border-b border-line bg-canvas">
                        <PreviewThumb kind="option" id={option.id} styleId={styleId} device={device} />
                      </div>
                      <div className="p-1.5">
                        <p className="text-[10.5px] font-medium text-ink">{pickName(lang, option)}</p>
                        <p className="mt-0.5 truncate text-[9.5px] text-faint" title={option.summary}>
                          {option.summary}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[10.5px] text-faint">{t('drawer.noOptions')}</p>
              )}
            </Section>
            <Section title={t('drawer.secInteractions', { n: related.length })}>
              {related.length ? (
                <div className="flex flex-wrap gap-1">
                  {related.map((action) => (
                    <button
                      key={action.id}
                      type="button"
                      onClick={() => onOpenDetail({ kind: 'interaction', id: action.id })}
                      className="rounded border border-line px-1.5 py-0.5 text-[10px] text-muted transition hover:border-accent/40 hover:text-accent"
                    >
                      {pickName(lang, action)}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-[10.5px] text-faint">{t('drawer.noInteractions')}</p>
              )}
            </Section>
            {naming.length > 0 && (
              <Section title={t('drawer.secNaming')}>
                {naming.map((row) => (
                  <div key={row.id} className="flex items-center justify-between gap-2 py-0.5">
                    <span className="text-[10.5px] text-faint">{row.label}</span>
                    <span className="flex items-center gap-1.5">
                      <code className="font-mono text-[11px] text-ink">{row.value}</code>
                      {row.absent ? (
                        <span className="text-[9px] text-faint">{t('drawer.absent')}</span>
                      ) : row.differs ? (
                        <span className="text-[9px] text-amber-600 dark:text-amber-400">{t('drawer.differs')}</span>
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
        kindLabel: `${t('drawer.kindVariant')} · ${labels.family[target.family]}`,
        title: pickName(lang, target),
        subtitle: `${component?.name ?? target.componentId} · ${lang === 'en' ? target.name : target.nameEn}`,
        preview: <PreviewThumb kind="variant" id={target.id} styleId={styleId} device={device} />,
        href: `/variants?variant=${target.id}`,
        body: (
          <>
            <Section title={t('drawer.secShape')}>
              <p className="text-[11.5px] leading-5 text-muted">{target.summary}</p>
            </Section>
            <Section title={t('drawer.secKeyProps')}>
              <Field
                label={t('drawer.fieldFamily')}
                value={`${labels.family[target.family]}（${target.family}）`}
              />
              <Field label={t('drawer.fieldComponent')} value={component?.name ?? target.componentId} />
              <Field
                label={t('drawer.fieldPlatforms')}
                value={target.platforms.map((p) => labels.platform[p]).join(' / ')}
              />
              <Field
                label={t('drawer.fieldAnimated')}
                value={target.animated ? t('drawer.animatedYes') : t('drawer.no')}
              />
            </Section>
            <Section title={t('drawer.secFeatures')}>
              <Lines items={target.features} />
            </Section>
            <Section title={t('drawer.secBehavior')}>
              <Lines items={target.behaviors} />
            </Section>
            {target.interactionId && interactionMap[target.interactionId] && (
              <Section title={t('drawer.secRelated')}>
                <button
                  type="button"
                  onClick={() => onOpenDetail({ kind: 'interaction', id: target.interactionId as string })}
                  className="inline-flex items-center gap-1 rounded border border-accent/30 bg-accent-soft/40 px-2 py-1 text-[11px] text-accent transition hover:bg-accent-soft"
                >
                  {pickName(lang, interactionMap[target.interactionId])}
                  <ArrowUpRight size={10} />
                </button>
                <p className="mt-1.5 text-[10.5px] leading-4 text-faint">{t('drawer.variantAuto')}</p>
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
        kindLabel: `${t('drawer.kindInteraction')} · ${labels.interactionCategory[action.category]}`,
        title: pickName(lang, action),
        subtitle: lang === 'en' ? '' : action.nameEn,
        preview: <InteractionDemo id={action.id} styleId={styleId} device={device} />,
        href: `/interactions?interaction=${action.id}`,
        body: (
          <>
            <Section title={t('drawer.secTrigger')}>
              <p className="text-[11.5px] leading-5 text-muted">
                <span className="text-faint">{t('drawer.trigger')}</span>
                {action.trigger}
              </p>
              <p className="mt-1 text-[11.5px] leading-5 text-muted">
                <span className="text-faint">{t('drawer.feedback')}</span>
                {action.behavior}
              </p>
              <p className="mt-1 text-[11.5px] leading-5 text-muted">
                <span className="text-faint">{t('drawer.params')}</span>
                {action.params}
              </p>
            </Section>
            <Section title={t('drawer.secBestAvoid')}>
              <Lines items={action.bestFor} />
              <p className="mt-1.5 rounded-lg border border-dashed border-line px-2 py-1.5 text-[10.5px] leading-4 text-faint">
                {t('drawer.avoid')}
                {action.avoid}
              </p>
            </Section>
            <Section title={t('drawer.secExit')}>
              <Field label={t('drawer.fieldCancel')} value={action.cancellation} />
              <Field label={t('drawer.fieldKeyboard')} value={action.keyboardAlternative} />
              <Field label={t('drawer.fieldReduced')} value={action.reducedMotion} />
            </Section>
            <Section title={t('drawer.secUsableOn')}>
              <Chips items={action.relatedComponentIds.map((id) => componentMap[id]?.name ?? id)} />
            </Section>
          </>
        ),
      }
    }

    const page = pagePatternMap[item.id]
    if (!page) return null
    return {
      kindLabel: t('drawer.kindPattern'),
      title: pickName(lang, page),
      subtitle: lang === 'en' ? '' : page.nameEn,
      preview: <PreviewThumb kind="pattern" id={page.id} styleId={styleId} device={device} />,
      href: `/patterns?pattern=${page.id}`,
      body: (
        <>
          <Section title={t('drawer.secPageDuty')}>
            <p className="text-[11.5px] leading-5 text-muted">{page.summary}</p>
          </Section>
          <Section title={t('drawer.secLayout')}>
            <p className="text-[11.5px] leading-5 text-muted">{page.layout}</p>
          </Section>
          <Section title={t('drawer.secTypical', { n: page.componentIds.length })}>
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
          <Section title={t('drawer.secBestAvoid')}>
            <Chips items={page.bestFor} />
            <p className="mt-1.5 rounded-lg border border-dashed border-line px-2 py-1.5 text-[10.5px] leading-4 text-faint">
              {t('drawer.avoid')}
              {page.avoid}
            </p>
          </Section>
        </>
      ),
    }
  }, [item, styleId, device, onOpenDetail, t, lang, labels])

  const { mounted } = usePresence(Boolean(item), 260)
  // 关闭时 item 已变 null，留住上一次的内容把滑出动画播完
  const [lastItem, setLastItem] = useState(item)
  const [lastContent, setLastContent] = useState(content)
  useEffect(() => {
    if (item) setLastItem(item)
    if (content) setLastContent(content)
  }, [item, content])

  // 抽屉挂到 body 上：向导步骤容器带 transform（步骤转场），
  // 会把 position:fixed 变成相对它定位，导致遮罩遮不到 footer、层级被底部栏压住。
  // 锁滚动只依赖 mounted：onClose 是内联函数，放进依赖会让副作用反复清理/重跑，
  // 清理时把已经写进去的 hidden 当成旧值存下来，就会出现「关掉抽屉后页面滚不动」。
  const closeRef = useRef(onClose)
  closeRef.current = onClose
  useEffect(() => {
    if (!mounted) return
    const body = document.body
    const prev = body.style.overflow
    body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeRef.current()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      // 兜底：旧值若已经是 hidden，说明上次清理漏了，直接松开，别把锁带出抽屉之外
      body.style.overflow = prev === 'hidden' ? '' : prev
      window.removeEventListener('keydown', onKey)
    }
  }, [mounted])

  // 进出场用 WAAPI 播：挂载即播，不依赖 CSS transition / @starting-style 的时序
  const panelRef = useRef<HTMLElement>(null)
  const scrimRef = useRef<HTMLButtonElement>(null)
  const wasOpen = useRef(false)
  useEffect(() => {
    const panel = panelRef.current
    const scrim = scrimRef.current
    if (!panel || !scrim) return
    const isOpen = Boolean(item)
    if (isOpen === wasOpen.current) return
    wasOpen.current = isOpen

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced || typeof panel.animate !== 'function') {
      panel.style.transform = isOpen ? 'none' : 'translateX(100%)'
      panel.style.opacity = isOpen ? '1' : '0'
      scrim.style.opacity = isOpen ? '1' : '0'
      return
    }

    const duration = 240
    const easing = 'cubic-bezier(.22,1,.36,1)'
    // 先清掉上一段动画，否则它带着 fill:both 会一直压住新动画的位移
    panel.getAnimations().forEach((item) => item.cancel())
    scrim.getAnimations().forEach((item) => item.cancel())
    panel.animate(
      isOpen
        ? [
            { transform: 'translateX(100%)', opacity: 0 },
            { transform: 'translateX(0)', opacity: 1 },
          ]
        : [
            { transform: 'translateX(0)', opacity: 1 },
            { transform: 'translateX(100%)', opacity: 0 },
          ],
      { duration, easing, fill: 'both' },
    )
    scrim.animate([{ opacity: isOpen ? 0 : 1 }, { opacity: isOpen ? 1 : 0 }], {
      duration: isOpen ? 200 : 160,
      easing: 'ease',
      fill: 'both',
    })
  }, [item, mounted])

  if (!mounted) return null
  const shownItem = item ?? lastItem
  const shownContent = content ?? lastContent
  if (!shownItem || !shownContent) return null
  const previewHeight =
    device === 'mobile' ? (shownItem.kind === 'page' ? 'h-[400px]' : 'h-[230px]') : 'h-[210px]'

  return createPortal(
    <div className="fixed inset-0 z-[80] flex justify-end">
      <button
        ref={scrimRef}
        type="button"
        aria-label={t('drawer.closeAria')}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/35 backdrop-blur-[1px]"
      />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={t('drawer.ariaLabel', { name: shownContent.title })}
        className="relative flex h-full w-full max-w-[440px] flex-col border-l border-line bg-canvas shadow-2xl"
      >
        <header className="flex items-start gap-2 border-b border-line px-4 py-3">
          <div className="min-w-0 flex-1">
            <p className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-accent/80">
              {shownContent.kindLabel}
            </p>
            <p className="mt-0.5 truncate text-[15px] font-semibold text-ink">{shownContent.title}</p>
            <p className="truncate font-mono text-[10px] text-faint">{shownContent.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('drawer.close')}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line text-muted transition hover:text-ink"
          >
            <X size={14} />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className={`w-full overflow-hidden border-b border-line bg-canvas ${previewHeight}`}>
            {shownContent.preview}
          </div>
          <div className="pb-1">{shownContent.body}</div>
          <div className="px-4 py-3">
            <Link
              to={shownContent.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[11px] text-faint transition hover:text-accent"
            >
              {t('drawer.openDetail')} <ArrowUpRight size={10} />
            </Link>
          </div>
        </div>
      </aside>
    </div>,
    document.body,
  )
}
