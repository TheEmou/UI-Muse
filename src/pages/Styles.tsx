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

export function StylesPage() {
  const { t, lang } = useI18n()
  const labels = labelsFor(lang)
  const recipe = useAppStore((state) => state.recipe)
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

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {designStyles.map((style, index) => {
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
                  0{index + 1}
                </span>
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Link to={`/styles/${style.id}`} className="block">
                      <h2 className="truncate text-[16px] font-semibold text-ink">{styleName}</h2>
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
                  <span className="chip">
                    {style.category === 'system'
                      ? t('styles.categorySystem')
                      : style.category === 'aesthetic'
                        ? t('styles.categoryAesthetic')
                        : t('styles.categoryTone')}
                  </span>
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
    </div>
  )
}
