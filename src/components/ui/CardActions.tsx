import type { RecipeKind } from '@/types'
import { CopyButton } from './CopyButton'
import { RecipeToggle } from './RecipeToggle'
import { cn } from '@/lib/utils'

interface CardActionsProps {
  /** 要复制的提示词正文 */
  text: string
  /** 复制按钮的 aria-label / title */
  label: string
  kind: RecipeKind
  id: string
  className?: string
}

/**
 * 卡片统一操作区：复制提示词 + 加入配方，固定右下角。
 * 全站卡片都走这一层，避免每个页面各排一套按钮。
 */
export function CardActions({ text, label, kind, id, className }: CardActionsProps) {
  return (
    <div className={cn('flex items-center justify-end gap-1.5', className)}>
      <CopyButton text={text} label={label} iconOnly />
      <RecipeToggle kind={kind} id={id} compact />
    </div>
  )
}
