import { Link, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Layers, X } from 'lucide-react'
import { recipeCount, useAppStore } from '@/store/useAppStore'
import { usePresence } from '@/lib/usePresence'
import { useI18n } from '@/i18n'

/** 底部悬浮的配方栏：任意页面选择后出现 */
export function RecipeBar() {
  const recipe = useAppStore((s) => s.recipe)
  const clearRecipe = useAppStore((s) => s.clearRecipe)
  const location = useLocation()
  const { t } = useI18n()
  const count = recipeCount(recipe)
  const show = count > 0 && location.pathname !== '/recipe'
  const { mounted } = usePresence(show, 220)
  const barRef = useRef<HTMLDivElement>(null)
  const wasShown = useRef(false)
  // 出场用 WAAPI，挂载即播，不依赖 CSS 过渡的时序
  useEffect(() => {
    const el = barRef.current
    if (!el || show === wasShown.current) return
    wasShown.current = show
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced || typeof el.animate !== 'function') {
      el.style.transform = show ? 'none' : 'translateY(12px)'
      el.style.opacity = show ? '1' : '0'
      return
    }
    el.getAnimations().forEach((item) => item.cancel())
    el.animate(
      show
        ? [
            { transform: 'translateY(12px)', opacity: 0 },
            { transform: 'translateY(0)', opacity: 1 },
          ]
        : [
            { transform: 'translateY(0)', opacity: 1 },
            { transform: 'translateY(12px)', opacity: 0 },
          ],
      { duration: 200, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' },
    )
  }, [show, mounted])
  // 清空时数字先留住一帧，滑出动画里不会闪成 0
  const [lastCount, setLastCount] = useState(count)
  useEffect(() => {
    if (count > 0) setLastCount(count)
  }, [count])

  if (!mounted) return null

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
      <div
        ref={barRef}
        className="pointer-events-auto flex max-w-full items-center gap-2 rounded-full border border-line bg-surface/95 py-2 pl-3 pr-2 shadow-lift backdrop-blur-xl"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-white">
          <Layers size={13} />
        </span>
        <span className="text-[12px] font-medium text-ink">
          {t('ui.recipe')}{' '}
          <span key={count} className="inline-block font-mono text-accent animate-bump">
            {count || lastCount}
          </span>
        </span>
        <span className="hidden text-[11px] text-faint sm:inline">{t('ui.recipeKinds')}</span>
        <Link
          to="/recipe"
          className="ml-1 inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1.5 text-[12px] font-semibold text-white transition hover:opacity-90"
        >
          {t('ui.makePrompt')} <ArrowRight size={12} />
        </Link>
        <button
          onClick={clearRecipe}
          aria-label={t('ui.clearRecipe')}
          className="flex h-7 w-7 items-center justify-center rounded-full text-faint transition hover:text-ink"
        >
          <X size={13} />
        </button>
      </div>
    </div>
  )
}
