import { Link, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Layers, Trash2 } from 'lucide-react'
import { recipeCount, useAppStore } from '@/store/useAppStore'
import { buildRecipeGroups } from '@/lib/recipeGroups'
import { PreviewThumb } from '@/components/preview/PreviewThumb'
import { usePresence } from '@/lib/usePresence'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'

/** 右下角的配方购物车：数量角标 + 展开已选缩略清单 */
export function RecipeBar() {
  const recipe = useAppStore((s) => s.recipe)
  const clearRecipe = useAppStore((s) => s.clearRecipe)
  const location = useLocation()
  const { t, lang } = useI18n()
  const count = recipeCount(recipe)
  const show = count > 0 && location.pathname !== '/recipe'
  const { mounted } = usePresence(show, 220)
  const [open, setOpen] = useState(false)
  const panel = usePresence(open, 260)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const wasShown = useRef(false)
  const groups = buildRecipeGroups(recipe, lang, t)
  const styleId = recipe.styleIds[0] ?? 'business'

  // 出场用 WAAPI，挂载即播，不依赖 CSS 过渡的时序
  useEffect(() => {
    const el = buttonRef.current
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

  // 配方清空或切页时收起面板
  useEffect(() => {
    if (!show) setOpen(false)
  }, [show])
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  // 点击外部或 Escape 收起
  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  // 清空时数字先留住一帧，滑出动画里不会闪成 0
  const [lastCount, setLastCount] = useState(count)
  useEffect(() => {
    if (count > 0) setLastCount(count)
  }, [count])

  if (!mounted) return null

  return (
    <div
      ref={rootRef}
      className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6"
    >
      {panel.mounted && (
        <section
          id="recipe-cart-panel"
          role="region"
          aria-label={t('ui.selectedRecipe')}
          aria-hidden={!open}
          className={cn(
            'w-[min(88vw,350px)] origin-bottom-right overflow-hidden rounded-2xl border border-line bg-surface shadow-lift will-change-transform',
            'transition-[opacity,transform] duration-[240ms] ease-[cubic-bezier(.4,0,.2,1)] motion-reduce:transition-none',
            panel.visible
              ? 'translate-y-0 scale-100 opacity-100'
              : 'pointer-events-none translate-y-3 scale-[.96] opacity-0',
          )}
        >
          <div className="flex items-start justify-between gap-3 border-b border-line px-4 py-3">
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-[13px] font-semibold text-ink">
                {t('ui.selectedRecipe')}
                <span className="rounded-full bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] font-medium text-accent">
                  {count}
                </span>
              </p>
              <p className="mt-0.5 truncate text-[10px] text-faint">{t('ui.recipeKinds')}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                clearRecipe()
                setOpen(false)
              }}
              aria-label={t('ui.clearRecipe')}
              title={t('ui.clearRecipe')}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-faint transition hover:bg-elevated hover:text-red-500"
            >
              <Trash2 size={13} />
            </button>
          </div>

          <div className="max-h-[min(56vh,420px)] overflow-y-auto overscroll-contain px-2 py-2 [scrollbar-width:thin]">
            {groups.map((group) =>
              group.ids.length === 0 ? null : (
                <section key={group.kind} className="py-1">
                  <div className="flex items-center justify-between px-2 pb-1">
                    <span className="text-[9.5px] font-semibold uppercase tracking-wider text-faint">
                      {group.label}
                    </span>
                    <span className="font-mono text-[9.5px] text-faint">{group.ids.length}</span>
                  </div>
                  <div className="space-y-1">
                    {group.ids.map((id) => (
                      <div key={id} className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-elevated">
                        <span className="h-9 w-12 shrink-0 overflow-hidden rounded-md border border-line bg-canvas">
                          <PreviewThumb
                            kind={group.kind}
                            id={id}
                            styleId={group.kind === 'style' ? id : styleId}
                            paletteId={recipe.paletteId}
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[11.5px] font-medium text-ink">{group.name(id)}</span>
                          <span className="block truncate font-mono text-[9px] text-faint">{group.sub(id)}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              ),
            )}
          </div>

          <div className="border-t border-line p-3">
            <Link
              to="/recipe"
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-accent px-3 py-2 text-[12px] font-semibold text-white transition hover:opacity-90"
            >
              {t('ui.makePrompt')} <ArrowRight size={13} />
            </Link>
          </div>
        </section>
      )}

      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="recipe-cart-panel"
        aria-label={`${t('ui.selectedRecipe')} · ${count || lastCount}`}
        className={cn(
          'relative flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white shadow-lift transition duration-200 hover:scale-[1.03] active:scale-95',
          open && 'ring-4 ring-accent/15',
        )}
      >
        <Layers
          size={20}
          className={cn('transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)]', open && 'rotate-6 scale-110')}
        />
        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-canvas bg-ink px-1 font-mono text-[9.5px] font-semibold text-canvas">
          {count || lastCount}
        </span>
      </button>
    </div>
  )
}
