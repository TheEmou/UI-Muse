import { Check, Monitor, PaintBucket, Smartphone } from 'lucide-react'
import { designStyles, getPalette, getStyle } from '@/data/styles'
import { PreviewThumb } from '@/components/preview/PreviewThumb'
import { Collapse } from '@/components/ui/Collapse'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'
import type { WizardPlatform } from './PlatformStep'

interface StyleStepProps {
  platform: WizardPlatform
  onEditPlatform: () => void
  styleId: string | null
  onSelectStyle: (id: string) => void
  paletteId: string | null
  onSelectPalette: (id: string | null) => void
  note: string
  onNoteChange: (note: string) => void
}

/**
 * 第 3 步：先单选一种风格定骨架，再在这个风格卡片内部挑一组配色。
 * 卡片是同一个工作台页面在该风格下的完整渲染；配色行只在选中的卡片里展开。
 */
export function StyleStep({
  platform,
  onEditPlatform,
  styleId,
  onSelectStyle,
  paletteId,
  onSelectPalette,
  note,
  onNoteChange,
}: StyleStepProps) {
  const mobile = platform === 'app'
  const { t, lang } = useI18n()
  const paletteName = (palette: { name: string; nameEn: string }) =>
    lang === 'en' ? palette.nameEn || palette.name : palette.name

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

      <p className="mt-5 text-[11px] text-faint">{t('wizard.style.single')}</p>

      <div
        className={cn(
          'mt-2 grid items-start gap-3',
          mobile ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
        )}
      >
        {designStyles.map((style) => {
          const active = styleId === style.id
          const shown = active ? getStyle(style.id, paletteId) : style
          const swatches = [shown.colorPalette.primary, shown.colorPalette.secondary, shown.colorPalette.background]
          const palettes = style.palettes ?? []
          const picked = active && paletteId ? getPalette(style.id, paletteId) : undefined

          return (
            <div
              key={style.id}
              className={cn(
                'overflow-hidden rounded-2xl border transition',
                active ? 'border-accent shadow-lift ring-1 ring-accent/25' : 'border-line bg-surface hover:border-accent/40',
              )}
            >
              <button
                type="button"
                onClick={() => onSelectStyle(style.id)}
                aria-pressed={active}
                className="block w-full text-left"
              >
                <span
                  className={cn(
                    'relative block overflow-hidden border-b border-line bg-canvas',
                    mobile ? 'aspect-[9/16]' : 'aspect-[3/2]',
                  )}
                >
                  <PreviewThumb
                    kind="style"
                    id={style.id}
                    styleId={style.id}
                    paletteId={active ? paletteId : null}
                    device={mobile ? 'mobile' : 'desktop'}
                  />
                  {active && (
                    <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-white">
                      <Check size={11} />
                    </span>
                  )}
                </span>
                <span className="block p-2.5">
                  <span className="block text-[12px] font-semibold text-ink">
                    {lang === 'en' ? style.nameEn || style.name : style.name}
                  </span>
                  <span className="mt-0.5 block truncate text-[10px] text-faint">{style.tagline}</span>
                  <span className="mt-1.5 flex items-center gap-1">
                    {swatches.map((color, index) => (
                      <span
                        key={`${color}-${index}`}
                        className="h-2.5 w-2.5 rounded-full border border-black/10"
                        style={{ background: color }}
                      />
                    ))}
                    <span className="ml-auto font-mono text-[9px] text-faint">{style.tokens.radius}</span>
                  </span>
                </span>
              </button>

              {/* 配色只出现在被选中的卡片底部：同一个骨架换一组强调色 */}
              <Collapse open={active}>
                <div className="border-t border-line bg-elevated/60 px-2.5 py-2.5">
                  <div className="flex items-center gap-1">
                    <PaintBucket size={10} className="text-accent" />
                    <span className="text-[10px] font-semibold text-ink">{t('wizard.style.paletteTitle')}</span>
                    <span className="ml-auto truncate text-[9.5px] text-faint">
                      {picked ? paletteName(picked) : t('wizard.style.paletteDefault')}
                    </span>
                  </div>

                  {palettes.length ? (
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onSelectPalette(null)}
                        aria-pressed={paletteId === null}
                        aria-label={`${t('wizard.style.paletteDefault')} · ${lang === 'en' ? style.nameEn || style.name : style.name}`}
                        title={t('wizard.style.paletteDefault')}
                        className={cn(
                          'flex h-6 items-center justify-center rounded-full border px-1.5 transition',
                          paletteId === null
                            ? 'border-accent ring-1 ring-accent/40'
                            : 'border-line hover:border-accent/50',
                        )}
                      >
                        <span className="flex">
                          {[style.colorPalette.primary, style.colorPalette.secondary, style.colorPalette.background].map(
                            (color, index) => (
                              <span
                                key={index}
                                className="-ml-1 h-3 w-3 rounded-full border border-white/70 first:ml-0"
                                style={{ background: color }}
                              />
                            ),
                          )}
                        </span>
                      </button>

                      {palettes.map((palette) => {
                        const on = paletteId === palette.id
                        return (
                          <button
                            key={palette.id}
                            type="button"
                            onClick={() => onSelectPalette(palette.id)}
                            aria-pressed={on}
                            aria-label={`${paletteName(palette)} · ${lang === 'en' ? palette.noteEn || palette.note : palette.note}`}
                            title={`${paletteName(palette)} — ${lang === 'en' ? palette.noteEn || palette.note : palette.note}`}
                            className={cn(
                              'flex h-6 items-center gap-1 rounded-full border px-1.5 transition',
                              on ? 'border-accent ring-1 ring-accent/40' : 'border-line hover:border-accent/50',
                            )}
                          >
                            <span className="h-3 w-3 rounded-full border border-black/10" style={{ background: palette.primary }} />
                            <span className="text-[9.5px] font-medium text-ink">{paletteName(palette)}</span>
                          </button>
                        )
                      })}
                    </div>
                  ) : (
                    <p className="mt-1.5 text-[9.5px] leading-4 text-faint">{t('wizard.style.paletteEmpty')}</p>
                  )}
                </div>
              </Collapse>
            </div>
          )
        })}
      </div>

      <p className="mt-4 text-[10.5px] leading-5 text-faint">{t('wizard.style.paletteNote')}</p>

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
