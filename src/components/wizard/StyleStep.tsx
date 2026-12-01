import { Check, Monitor, Smartphone } from 'lucide-react'
import { designStyles } from '@/data/styles'
import { PreviewThumb } from '@/components/preview/PreviewThumb'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'
import type { WizardPlatform } from './PlatformStep'

interface StyleStepProps {
  platform: WizardPlatform
  onEditPlatform: () => void
  styleIds: string[]
  onToggleStyle: (id: string) => void
  note: string
  onNoteChange: (note: string) => void
}

/** 第 3 步：同一个工作台页面在不同风格下的渲染，配色、圆角、字阶、密度一次看全 */
export function StyleStep({ platform, onEditPlatform, styleIds, onToggleStyle, note, onNoteChange }: StyleStepProps) {
  const mobile = platform === 'app'
  const { t } = useI18n()

  return (
    <section>
      <h1 className="text-[24px] font-semibold tracking-tight text-ink">{t('wizard.style.title')}</h1>
      <p className="mt-2 text-[13px] text-muted">{t('wizard.style.desc')}</p>

      <div className="mt-4 flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2">
        {mobile ? <Smartphone size={13} className="text-accent" /> : <Monitor size={13} className="text-accent" />}
        <span className="text-[11.5px] text-muted">
          {t('wizard.style.current')}
          <span className="font-medium text-ink">{mobile ? t('wizard.style.app') : t('wizard.style.web')}</span>
          {mobile ? t('wizard.style.appNote') : t('wizard.style.webNote')}
        </span>
        <button
          type="button"
          onClick={onEditPlatform}
          className="ml-auto shrink-0 text-[11px] text-accent transition hover:underline"
        >
          {t('wizard.style.change')}
        </button>
      </div>

      <div className={cn('mt-4 grid gap-3', mobile ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3')}>
        {designStyles.map((style) => {
          const active = styleIds.includes(style.id)
          const palette = [style.colorPalette.primary, style.colorPalette.secondary, style.colorPalette.background]
          return (
            <button
              key={style.id}
              type="button"
              onClick={() => onToggleStyle(style.id)}
              aria-pressed={active}
              className={cn(
                'overflow-hidden rounded-2xl border text-left transition',
                active ? 'border-accent shadow-lift ring-1 ring-accent/25' : 'border-line bg-surface hover:border-accent/40',
              )}
            >
              <span
                className={cn(
                  'relative block overflow-hidden border-b border-line bg-canvas',
                  mobile ? 'aspect-[9/16]' : 'aspect-[3/2]',
                )}
              >
                <PreviewThumb kind="style" id={style.id} styleId={style.id} device={mobile ? 'mobile' : 'desktop'} />
                {active && (
                  <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-white">
                    <Check size={11} />
                  </span>
                )}
              </span>
              <span className="block p-2.5">
                <span className="block text-[12px] font-semibold text-ink">{style.name}</span>
                <span className="mt-0.5 block truncate text-[10px] text-faint">{style.tagline}</span>
                <span className="mt-1.5 flex items-center gap-1">
                  {palette.map((color) => (
                    <span
                      key={color}
                      className="h-2.5 w-2.5 rounded-full border border-black/10"
                      style={{ background: color }}
                    />
                  ))}
                  <span className="ml-auto font-mono text-[9px] text-faint">{style.tokens.radius}</span>
                </span>
              </span>
            </button>
          )
        })}
      </div>

      <div className="mt-6">
        <p className="text-[12px] font-semibold text-ink">{t('wizard.style.note')}</p>
        <textarea
          value={note}
          onChange={(e) => onNoteChange(e.target.value)}
          rows={3}
          placeholder={t('wizard.style.notePlaceholder')}
          className="mt-2 w-full resize-none rounded-lg border border-line bg-surface px-3 py-2 text-[11.5px] leading-5 text-ink outline-none placeholder:text-faint focus:border-accent/50"
        />
      </div>
    </section>
  )
}
