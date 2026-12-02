import { Link } from 'react-router-dom'
import { ArrowRight, Check, RotateCcw, Sparkles, Wand2 } from 'lucide-react'
import type { PageSelection } from '@/types'
import { pagePatternMap } from '@/data/patterns'
import { designStyles, getPalette } from '@/data/styles'
import { componentMap } from '@/data/components'
import { variantMap } from '@/data/variants'
import { optionsOf } from '@/data/options'
import { interactionMap } from '@/data/interactions'
import { PreviewThumb } from '@/components/preview/PreviewThumb'
import { CopyButton } from '@/components/ui/CopyButton'
import { useI18n } from '@/i18n'
import { pickName } from '@/i18n/labels'
import { cn } from '@/lib/utils'
import type { WizardPlatform } from './PlatformStep'

interface PromptStepProps {
  platform: WizardPlatform
  styleId: string
  styleChosen: boolean
  paletteId?: string | null
  pages: PageSelection[]
  customPage: boolean
  prompt: string
  variantCount: number
  optionCount: number
  optionIds: string[]
  interactionCount: number
  saved: boolean
  onSave: () => void
  onReset: () => void
  onJump: (pageId: string, componentId?: string) => void
}

/** 第 4 步：先让用户复核「到底选了哪些东西」，再给可复制的提示词 */
export function PromptStep({
  platform,
  styleId,
  styleChosen,
  paletteId,
  pages,
  customPage,
  prompt,
  variantCount,
  optionCount,
  optionIds,
  interactionCount,
  saved,
  onSave,
  onReset,
  onJump,
}: PromptStepProps) {
  const { t, lang } = useI18n()
  const style = designStyles.find((item) => item.id === styleId)
  const palette = styleChosen && paletteId ? getPalette(styleId, paletteId) : undefined

  return (
    <section>
      <h1 className="flex items-center gap-2 text-[24px] font-semibold tracking-tight text-ink">
        <Wand2 size={20} className="text-accent" /> {t('wizard.prompt.title')}
      </h1>
      <p className="mt-2 text-[13px] text-muted">{t('wizard.prompt.desc')}</p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        <span className="chip">{platform === 'app' ? t('wizard.prompt.app') : t('wizard.prompt.web')}</span>
        <span className="chip">
          {styleChosen ? (style ? pickName(lang, style) : styleId) : t('wizard.prompt.styleSkipped')}
        </span>
        {palette && <span className="chip">{pickName(lang, palette)}</span>}
        {pages.map((pick) => (
          <span key={pick.pageId} className="chip">
            {pagePatternMap[pick.pageId]
              ? pickName(lang, pagePatternMap[pick.pageId])
              : t('componentStep.customTitle')}{' '}
            · {pick.componentIds.length}
            {lang === 'en' ? '' : ' 个'}
          </span>
        ))}
        <span className="chip">{t('wizard.prompt.variants', { n: variantCount })}</span>
        {optionCount > 0 && <span className="chip">{t('wizard.prompt.options', { n: optionCount })}</span>}
        <span className="chip">{t('wizard.prompt.interactions', { n: interactionCount })}</span>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <span className="text-[12px] font-semibold text-ink">{t('wizard.prompt.list')}</span>
          <span className="text-[10.5px] text-faint">{t('wizard.prompt.listHint')}</span>
        </div>
        <div className="divide-y divide-line">
          {customPage && (
            <p className="bg-accent-soft/20 px-4 py-2.5 text-[11px] leading-5 text-muted">
              {t('wizard.prompt.customPages')}
            </p>
          )}
          {pages.map((pick) => {
            const pageId = pick.pageId
            const pattern = pagePatternMap[pageId]
            return (
              <div key={pageId} className="flex items-start gap-3 p-3">
                <span
                  className={cn(
                    'block h-[46px] w-[72px] shrink-0 overflow-hidden rounded-md border bg-canvas',
                    pattern ? 'border-line' : 'flex items-center justify-center border-dashed border-accent/40 text-accent/70',
                  )}
                >
                  {pattern ? (
                    <PreviewThumb kind="pattern" id={pageId} />
                  ) : (
                    <Sparkles size={15} />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2">
                    <span className="text-[12px] font-semibold text-ink">
                      {pattern ? pickName(lang, pattern) : t('wizard.prompt.customPage')}
                    </span>
                    <span className="text-[10px] text-faint">
                      {lang === 'en'
                        ? `${pick.componentIds.length} component${pick.componentIds.length === 1 ? '' : 's'}`
                        : t('promptStep.items', { n: pick.componentIds.length })}
                    </span>
                  </div>
                  {pick.componentIds.length ? (
                    <ul className="mt-1 grid gap-0.5 sm:grid-cols-2">
                      {pick.componentIds.map((componentId) => {
                        const component = componentMap[componentId]
                        const variant = variantMap[pick.variants[componentId]]
                        const options = optionsOf(componentId).filter((option) => optionIds.includes(option.id))
                        const actions = (pick.interactions[componentId] ?? [])
                          .map((id) => (interactionMap[id] ? pickName(lang, interactionMap[id]) : undefined))
                          .filter(Boolean)
                        return (
                          <li key={componentId}>
                            <button
                              type="button"
                              onClick={() => onJump(pageId, componentId)}
                              className="group flex w-full items-center gap-1.5 rounded-md px-1 py-1 text-left transition hover:bg-elevated"
                            >
                              <span className="block h-[26px] w-[40px] shrink-0 overflow-hidden rounded border border-line bg-canvas">
                                <PreviewThumb
                                  kind={variant ? 'variant' : 'component'}
                                  id={variant ? variant.id : componentId}
                                />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block truncate font-mono text-[10.5px] font-semibold text-ink">
                                  {component?.name ?? componentId}
                                </span>
                                <span className="block truncate text-[9.5px] text-faint">
                                  {variant ? pickName(lang, variant) : t('promptStep.defaultImpl')}
                                  {options.length ? ` · ${t('promptStep.options')} ${options.map((option) => pickName(lang, option)).join(' + ')}` : ''}
                                  {actions.length ? ` · ${actions.join(' + ')}` : ''}
                                </span>
                              </span>
                              <ArrowRight size={9} className="shrink-0 text-faint opacity-0 transition group-hover:opacity-100" />
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  ) : (
                    <p className="mt-1 text-[10.5px] text-faint">{t('promptStep.noComponents')}</p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <span className="text-[12px] font-semibold text-ink">{t('promptStep.prompt')}</span>
          <span className="text-[10.5px] text-faint">{t('promptStep.chars', { n: prompt.length })}</span>
        </div>
        <pre className="max-h-[380px] overflow-auto whitespace-pre-wrap break-words px-4 py-3 font-mono text-[11px] leading-5 text-muted">
          {prompt}
        </pre>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <CopyButton
          text={prompt}
          label={t('promptStep.copy')}
          copiedLabel={t('promptStep.copied')}
          variant="solid"
          className="!px-4 !py-2 !text-[12.5px]"
        />
        <button
          type="button"
          onClick={onSave}
          className={
            saved
              ? 'btn-ghost !border-accent/40 !text-accent'
              : 'btn-ghost'
          }
        >
          <span key={String(saved)} className="flex animate-icon-in items-center justify-center">
            {saved ? <Check size={14} /> : <Sparkles size={14} />}
          </span>
          {saved ? t('promptStep.saved') : t('promptStep.save')}
        </button>
        <button type="button" onClick={onReset} className="btn-ghost text-muted">
          <RotateCcw size={14} /> {t('promptStep.reset')}
        </button>
        {saved && (
          <Link to="/recipe" className="animate-fade-in text-[12px] text-accent hover:underline">
            {t('promptStep.goRecipe')}
          </Link>
        )}
      </div>
    </section>
  )
}
