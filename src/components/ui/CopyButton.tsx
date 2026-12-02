import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'

interface CopyButtonProps {
  text: string
  label?: string
  copiedLabel?: string
  className?: string
  variant?: 'solid' | 'ghost'
  /** 卡片操作区用纯图标，文案退到 title / aria-label */
  iconOnly?: boolean
}

export function CopyButton({ text, label, copiedLabel, className, variant = 'ghost', iconOnly = false }: CopyButtonProps) {
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    let success = false
    try {
      await navigator.clipboard.writeText(text)
      success = true
    } catch {
      const area = document.createElement('textarea')
      area.value = text
      document.body.appendChild(area)
      area.select()
      success = document.execCommand('copy')
      area.remove()
    }
    setCopied(success)
    if (success) window.setTimeout(() => setCopied(false), 1400)
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      aria-label={label ?? t('ui.copy')}
      title={copied ? copiedLabel ?? t('ui.copied') : label ?? t('ui.copy')}
      className={cn(
        'inline-flex items-center justify-center rounded-lg text-[11.5px] font-medium transition',
        iconOnly
          ? 'h-8 w-8 shrink-0'
          : 'min-h-11 gap-1.5 px-2.5 py-1.5 sm:min-h-0',
        variant === 'solid'
          ? 'bg-accent text-white hover:opacity-90'
          : 'border border-line bg-surface text-muted hover:text-accent',
        className,
      )}
    >
      <span key={String(copied)} className="flex animate-icon-in items-center justify-center">
        {copied ? <Check size={iconOnly ? 13 : 12} /> : <Copy size={iconOnly ? 13 : 12} />}
      </span>
      {iconOnly ? (
        <span className="sr-only">{copied ? copiedLabel ?? t('ui.copied') : label ?? t('ui.copy')}</span>
      ) : (
        copied ? copiedLabel ?? t('ui.copied') : label ?? t('ui.copy')
      )}
    </button>
  )
}
