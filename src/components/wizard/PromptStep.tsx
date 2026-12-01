import { Link } from 'react-router-dom'
import { ArrowRight, Check, RotateCcw, Sparkles, Wand2 } from 'lucide-react'
import type { PageSelection } from '@/types'
import { pagePatternMap } from '@/data/patterns'
import { designStyles } from '@/data/styles'
import { componentMap } from '@/data/components'
import { variantMap } from '@/data/variants'
import { interactionMap } from '@/data/interactions'
import { PreviewThumb } from '@/components/preview/PreviewThumb'
import { CopyButton } from '@/components/ui/CopyButton'
import { useI18n } from '@/i18n'
import type { WizardPlatform } from './PlatformStep'

interface PromptStepProps {
  platform: WizardPlatform
  styleIds: string[]
  pageIds: string[]
  picks: Record<string, PageSelection>
  prompt: string
  variantCount: number
  interactionCount: number
  saved: boolean
  onSave: () => void
  onReset: () => void
  onJump: (pageId: string, componentId?: string) => void
}

const emptyPick = (pageId: string): PageSelection => ({ pageId, componentIds: [], variants: {}, interactions: {} })

/** 第 4 步：先让用户复核「到底选了哪些东西」，再给可复制的提示词 */
export function PromptStep({
  platform,
  styleIds,
  pageIds,
  picks,
  prompt,
  variantCount,
  interactionCount,
  saved,
  onSave,
  onReset,
  onJump,
}: PromptStepProps) {
  const { t } = useI18n()

  return (
    <section>
      <h1 className="flex items-center gap-2 text-[24px] font-semibold tracking-tight text-ink">
        <Wand2 size={20} className="text-accent" /> {t('wizard.prompt.title')}
      </h1>
      <p className="mt-2 text-[13px] text-muted">{t('wizard.prompt.desc')}</p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        <span className="chip">{platform === 'app' ? t('wizard.prompt.app') : t('wizard.prompt.web')}</span>
        {styleIds.map((id) => (
          <span key={id} className="chip">
            {designStyles.find((style) => style.id === id)?.name}
          </span>
        ))}
        {pageIds.map((id) => (
          <span key={id} className="chip">
            {pagePatternMap[id]?.name} · {(picks[id] ?? emptyPick(id)).componentIds.length}
          </span>
        ))}
        <span className="chip">{t('wizard.prompt.variants', { n: variantCount })}</span>
        <span className="chip">{t('wizard.prompt.interactions', { n: interactionCount })}</span>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <span className="text-[12px] font-semibold text-ink">{t('wizard.prompt.list')}</span>
          <span className="text-[10.5px] text-faint">{t('wizard.prompt.listHint')}</span>
        </div>
        <div className="divide-y divide-line">
          {!pageIds.length && (
            <p className="px-4 py-5 text-center text-[11.5px] leading-5 text-muted">{t('wizard.prompt.emptyPages')}</p>
          )}
          {pageIds.map((pageId) => {
            const pattern = pagePatternMap[pageId]
            const pick = picks[pageId] ?? emptyPick(pageId)
            if (!pattern) return null
            return (
              <div key={pageId} className="flex items-start gap-3 p-3">
                <span className="block h-[46px] w-[72px] shrink-0 overflow-hidden rounded-md border border-line bg-canvas">
                  <PreviewThumb kind="pattern" id={pageId} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2">
                    <span className="text-[12px] font-semibold text-ink">{pattern.name}</span>
                    <span className="text-[10px] text-faint">{pick.componentIds.length} 件组件</span>
                  </div>
                  {pick.componentIds.length ? (
                    <ul className="mt-1 grid gap-0.5 sm:grid-cols-2">
                      {pick.componentIds.map((componentId) => {
                        const component = componentMap[componentId]
                        const variant = variantMap[pick.variants[componentId]]
                        const actions = (pick.interactions[componentId] ?? [])
                          .map((id) => interactionMap[id]?.name)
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
                                  {variant?.name ?? '默认做法'}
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
                    <p className="mt-1 text-[10.5px] text-faint">未指定组件，按页面职责自行选用。</p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <span className="text-[12px] font-semibold text-ink">提示词</span>
          <span className="text-[10.5px] text-faint">{prompt.length} 字符</span>
        </div>
        <pre className="max-h-[380px] overflow-auto whitespace-pre-wrap break-words px-4 py-3 font-mono text-[11px] leading-5 text-muted">
          {prompt}
        </pre>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <CopyButton
          text={prompt}
          label="复制提示词"
          copiedLabel="已复制到剪贴板"
          variant="solid"
          className="!px-4 !py-2 !text-[12.5px]"
        />
        <button type="button" onClick={onSave} className="btn-ghost">
          {saved ? <Check size={14} /> : <Sparkles size={14} />}
          {saved ? '已存入配方' : '存入我的配方'}
        </button>
        <button type="button" onClick={onReset} className="btn-ghost text-muted">
          <RotateCcw size={14} /> 重新来一次
        </button>
        {saved && (
          <Link to="/recipe" className="text-[12px] text-accent hover:underline">
            去配方页查看 →
          </Link>
        )}
      </div>
    </section>
  )
}
