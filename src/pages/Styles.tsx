import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Palette } from 'lucide-react'
import { designStyles, styleMap } from '@/data/styles'
import { ComponentPreview } from '@/components/preview'
import { CardActions } from '@/components/ui/CardActions'
import { buildStylePrompt } from '@/lib/prompt'
import { useAppStore } from '@/store/useAppStore'
import { useI18n } from '@/i18n'
import { labelsFor } from '@/i18n/labels'

type StyleCategoryId = 'system' | 'aesthetic' | 'tone'

const CATEGORY_ORDER: StyleCategoryId[] = ['system', 'aesthetic', 'tone']

export function StylesPage() {
  const { t, lang } = useI18n()
  const labels = labelsFor(lang)
  const recipe = useAppStore((state) => state.recipe)
  const [category, setCategory] = useState<StyleCategoryId | 'all'>('all')
  const [toast, setToast] = useState<{ key: number; styleId: string; text: string } | null>(null)
  const previousStyle = useRef(recipe.styleIds[0] ?? null)

  useEffect(() => {
    const nextStyleId = recipe.styleIds[0] ?? null
    const previousStyleId = previousStyle.current
    if (nextStyleId && previousStyleId && nextStyleId !== previousStyleId) {
      const nextStyle = styleMap[nextStyleId]
      if (nextStyle) {
        setToast({
          key: Date.now(),
          styleId: nextStyleId,
          text: t('styles.replacedToast', {
            name: lang === 'en' ? nextStyle.nameEn : nextStyle.name,
          }),
        })
      }
    }
    previousStyle.current = nextStyleId
  }, [recipe.styleIds, t, lang])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2400)
    return () => window.clearTimeout(timer)
  }, [toast])

  const categoryMeta: Record<StyleCategoryId, { name: string; desc: string }> = {
    system: { name: t('styles.categorySystem'), desc: t('styles.categoryDescSystem') },
    aesthetic: { name: t('styles.categoryAesthetic'), desc: t('styles.categoryDescAesthetic') },
    tone: { name: t('styles.categoryTone'), desc: t('styles.categoryDescTone') },
  }

  const allGroups = CATEGORY_ORDER.map((id) => ({
    id,
    ...categoryMeta[id],
    items: designStyles.filter((style) => style.category === id),
  }))

  const groups = allGroups.filter((group) => category === 'all' || group.id === category)
  const visibleCount = groups.reduce((total, group) => total + group.items.length, 0)

  const filterChips: { id: StyleCategoryId | 'all'; label: string; count: number }[] = [
    { id: 'all', label: t('styles.filterAll'), count: designStyles.length },
    ...allGroups.map((group) => ({ id: group.id, label: group.name, count: group.items.length })),
  ]

  return (
    <div className="shell py-10">
      <div className="max-w-2xl">
        <p className="label-xs">Design Styles</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-[34px]">
          {t('styles.title', { n: designStyles.length })}
        </h1>
        <p className="mt-3 text-[13.5px] leading-7 text-muted">
          {t('styles.desc1')}
          {lang === 'en' ? ' ' : ''}
          {t('styles.desc2', { n: designStyles.length })}
        </p>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-2 border-b border-line pb-4">
        <span className="label-xs mr-1">{t('styles.filterLabel')}</span>
        {filterChips.map((chip) => {
          const active = category === chip.id
          return (
            <button
              key={chip.id}
              type="button"
              onClick={() => setCategory(chip.id)}
              aria-pressed={active}
              className={
                active
                  ? 'rounded-full border border-accent bg-accent-soft px-2.5 py-1 text-[11.5px] font-medium text-accent'
                  : 'rounded-full border border-line px-2.5 py-1 text-[11.5px] text-muted transition hover:text-ink'
              }
            >
              {chip.label}
              <span className="ml-1.5 font-mono text-[10px] opacity-60">{chip.count}</span>
            </button>
          )
        })}
        <span className="ml-auto font-mono text-[11px] text-faint">
          {t('styles.visibleCount', { n: visibleCount })}
        </span>
      </div>

      {groups.map((group) => (
        <section key={group.id} className="mt-8">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 className="text-[15px] font-semibold text-ink">{group.name}</h2>
            <span className="font-mono text-[11px] text-faint">{String(group.items.length).padStart(2, '0')}</span>
            <p className="text-[12px] leading-6 text-muted">{group.desc}</p>
          </div>

          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {group.items.map((style, index) => {
              const styleName = lang === 'en' ? style.nameEn : style.name
              return (
                <article
                  key={style.id}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lift"
                >
                  <Link
                    to={`/styles/${style.id}`}
                    aria-label={styleName}
                    className="relative grid h-[204px] grid-cols-2 border-b border-line"
                  >
                    <div className="relative overflow-hidden border-r border-line">
                      <ComponentPreview id="button" styleId={style.id} scale={0.78} />
                    </div>
                    <div className="relative overflow-hidden">
                      <ComponentPreview id="input" styleId={style.id} scale={0.72} />
                    </div>
                    <span className="absolute left-3 top-3 rounded-md bg-canvas/70 px-1.5 py-0.5 font-mono text-[10px] text-ink/70 backdrop-blur-sm">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </Link>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link to={`/styles/${style.id}`} className="block">
                          <h3 className="truncate text-[16px] font-semibold text-ink">{styleName}</h3>
                        </Link>
                        {lang === 'zh' && (
                          <p className="mt-0.5 font-mono text-[11px] text-faint">{style.nameEn}</p>
                        )}
                      </div>
                      <Link
                        to={`/styles/${style.id}`}
                        aria-label={styleName}
                        className="text-faint transition group-hover:translate-x-0.5 group-hover:text-accent"
                      >
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                    <p className="mt-2.5 text-[12.5px] leading-6 text-muted">{style.description}</p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      <span className="chip">{categoryMeta[style.category].name}</span>
                      <span className="chip">{labels.accessibility[style.accessibility]}</span>
                      {style.features.slice(0, 2).map((feature) => (
                        <span key={feature} className="chip">
                          {feature}
                        </span>
                      ))}
                    </div>

                    <p className="mt-3 truncate text-[11px] text-faint">{style.representatives.join(' · ')}</p>

                    <div className="mt-auto flex items-center gap-2 border-t border-line pt-3.5">
                      <Palette size={12} className="shrink-0 text-faint" />
                      <div className="flex shrink-0 gap-1">
                        {[
                          style.colorPalette.primary,
                          style.colorPalette.secondary,
                          style.colorPalette.background,
                          style.colorPalette.text,
                        ].map((color) => (
                          <span
                            key={color}
                            className="h-3.5 w-3.5 rounded-full border border-black/10"
                            style={{ background: color }}
                          />
                        ))}
                      </div>
                      <CardActions
                        className="ml-auto shrink-0"
                        text={buildStylePrompt(style.id)}
                        label={t('styles.copy')}
                        kind="style"
                        id={style.id}
                      />
                    </div>
                  </div>

                  {toast?.styleId === style.id && (
                    <div
                      key={toast.key}
                      role="status"
                      aria-live="polite"
                      className="pointer-events-none absolute bottom-[54px] right-5 z-20 max-w-[calc(100%-2.5rem)] animate-pop-in whitespace-nowrap rounded-lg bg-ink px-3 py-1.5 text-[11px] leading-4 text-canvas shadow-lift"
                    >
                      {toast.text}
                      <span className="absolute -bottom-1 right-3 h-2 w-2 rotate-45 bg-ink" />
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}
