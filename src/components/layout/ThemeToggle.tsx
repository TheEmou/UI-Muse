import { Moon, Sun } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { useI18n } from '@/i18n'

const SWAP_MS = 320

export function ThemeToggle() {
  const theme = useAppStore((s) => s.theme)
  const toggleTheme = useAppStore((s) => s.toggleTheme)
  const { t } = useI18n()
  const label = theme === 'dark' ? t('theme.toLight') : t('theme.toDark')

  // 只在这次切换的 320ms 内给全局开颜色过渡，平时不拖累 hover 等交互
  const swap = () => {
    const root = document.documentElement
    root.classList.add('theme-anim')
    toggleTheme()
    window.setTimeout(() => root.classList.remove('theme-anim'), SWAP_MS)
  }

  return (
    <button
      onClick={swap}
      aria-label={label}
      title={label}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-elevated text-muted transition hover:text-ink"
    >
      <span key={theme} className="flex animate-icon-in items-center justify-center">
        {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
      </span>
    </button>
  )
}
