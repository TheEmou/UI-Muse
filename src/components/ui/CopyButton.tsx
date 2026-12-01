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
}

export function CopyButton({ text, label, copiedLabel, className, variant = 'ghost' }: CopyButtonProps) {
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
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11.5px] font-medium transition sm:min-h-0',
        variant === 'solid'
          ? 'bg-accent text-white hover:opacity-90'
          : 'border border-line bg-surface text-muted hover:text-accent',
        className,
      )}
    >
      <span key={String(copied)} className="flex animate-icon-in items-center justify-center">
        {copied ? <Check size={12} /> : <Copy size={12} />}
      </span>
      {copied ? copiedLabel ?? t('ui.copied') : label ?? t('ui.copy')}
    </button>
  )
}
