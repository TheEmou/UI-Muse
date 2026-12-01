import { Check, Info, Layers, X } from 'lucide-react'
import { pagePatterns, pagePatternMap } from '@/data/patterns'
import { PreviewThumb } from '@/components/preview/PreviewThumb'
import { useI18n } from '@/i18n'
import { labelsFor, pickName } from '@/i18n/labels'
import { cn } from '@/lib/utils'
import type { WizardPlatform } from './PlatformStep'

interface PageStepProps {
  pageIds: string[]
  platform: WizardPlatform
  onToggle: (id: string) => void
  onOpenDetail: (id: string) => void
}

/** 第 2 步：页面范式本身是布局骨架，缩略图基本 1:1，直接看结构拍板 */
export function PageStep({ pageIds, platform, onToggle, onOpenDetail }: PageStepProps) {
  const mobile = platform === 'app'
  const { t, lang } = useI18n()
  const labels = labelsFor(lang)

  return (
    <section>
      <h1 className="text-[24px] font-semibold tracking-tight text-ink">{t('wizard.page.title')}</h1>
      <p className="mt-2 text-[13px] text-muted">
        {t('wizard.page.desc')}
        {mobile && ` ${t('wizard.page.descMobile')}`}
      </p>

      <div
        className={cn(
          'mt-6 grid gap-3',
          mobile ? 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6' : 'sm:grid-cols-2 lg:grid-cols-4',
        )}
      >
        {pagePatterns.map((pattern) => {
          const active = pageIds.includes(pattern.id)
          return (
            <div key={pattern.id} className="group relative">
              <button
                type="button"
                onClick={() => onToggle(pattern.id)}
                aria-pressed={active}
                className={cn(
                  'w-full overflow-hidden rounded-2xl border text-left transition',
                  active
                    ? 'border-accent bg-accent-soft/30 shadow-lift ring-1 ring-accent/25'
                    : 'border-line bg-surface hover:border-accent/40 hover:shadow-card',
                )}
              >
                <span
                  className={cn(
                    'relative block overflow-hidden border-b border-line bg-canvas',
                    mobile ? 'aspect-[9/16]' : 'aspect-[16/10]',
                  )}
                >
                  <PreviewThumb kind="pattern" id={pattern.id} device={mobile ? 'mobile' : 'desktop'} />
                  {active && (
                    <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-white">
                      <Check size={11} />
                    </span>
                  )}
                </span>
                <span className="block p-3">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="text-[13px] font-semibold text-ink">{pickName(lang, pattern)}</span>
                    <span className="shrink-0 font-mono text-[9px] text-faint">
                      {lang === 'en' ? pattern.name : pattern.nameEn}
                    </span>
                  </span>
                  <span className="mt-1 block line-clamp-2 text-[11px] leading-4 text-muted">{pattern.summary}</span>
                  <span className="mt-1.5 flex items-center gap-1">
                    {pattern.platforms.map((item) => (
                      <span
                        key={item}
                        className="rounded border border-line px-1 py-0.5 text-[8.5px] font-medium text-faint"
                      >
                        {labels.platform[item]}
                      </span>
                    ))}
                    <span className="ml-auto text-[9px] text-faint">
                      {t('wizard.page.parts', { n: pattern.componentIds.length })}
                    </span>
                  </span>
                </span>
              </button>
              <button
                type="button"
                onClick={() => onOpenDetail(pattern.id)}
                aria-label={t('wizard.page.detail', { name: pickName(lang, pattern) })}
                className="absolute left-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-line/60 bg-surface/85 text-faint opacity-0 backdrop-blur transition hover:text-ink focus-visible:opacity-100 group-hover:opacity-100 lg:hidden"
              >
                <Info size={11} />
              </button>
            </div>
          )
        })}
      </div>

      {pageIds.length > 0 && (
        <div className="mt-6 rounded-2xl border border-line bg-surface p-3">
          <p className="flex items-center gap-1.5 text-[11px] text-faint">
            <Layers size={12} className="text-accent" /> {t('wizard.page.selected', { n: pageIds.length })}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {pageIds.map((id) => {
              const pattern = pagePatternMap[id]
              if (!pattern) return null
              return (
                <span
                  key={id}
                  className="flex items-center gap-1.5 rounded-lg border border-line bg-canvas py-1 pl-1 pr-1"
                >
                  <span className="block h-[26px] w-[42px] overflow-hidden rounded border border-line">
                    <PreviewThumb kind="pattern" id={id} />
                  </span>
                  <span className="text-[11px] font-medium text-ink">{pickName(lang, pattern)}</span>
                  <button
                    type="button"
                    onClick={() => onToggle(id)}
                    aria-label={t('wizard.page.remove', { name: pickName(lang, pattern) })}
                    className="flex h-6 w-6 items-center justify-center rounded text-faint transition hover:text-ink"
                  >
                    <X size={11} />
                  </button>
                </span>
              )
            })}
          </div>
        </div>
      )}
    </section>
  )
}
