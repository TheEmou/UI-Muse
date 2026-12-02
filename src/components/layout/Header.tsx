import { useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  Heart,
  Languages,
  Layers,
  LayoutGrid,
  Menu,
  MousePointerClick,
  Palette,
  PanelsTopLeft,
  ShieldCheck,
  Sparkles,
  Tags,
  Wand2,
  X,
} from 'lucide-react'
import { SearchBox } from './SearchBox'
import { Collapse } from '@/components/ui/Collapse'
import { ThemeToggle } from './ThemeToggle'
import { useAppStore, recipeCount } from '@/store/useAppStore'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'
import { SHOW_FAVORITES } from '@/lib/uiFlags'

const navItems = [
  { to: '/', key: 'nav.explore', icon: Sparkles },
  { to: '/components', key: 'nav.components', icon: LayoutGrid },
  { to: '/variants', key: 'nav.variants', icon: Layers },
  { to: '/interactions', key: 'nav.interactions', icon: MousePointerClick },
  { to: '/styles', key: 'nav.styles', icon: Palette },
  { to: '/states', key: 'nav.states', icon: ShieldCheck },
  { to: '/patterns', key: 'nav.patterns', icon: PanelsTopLeft },
  { to: '/guidelines', key: 'nav.guidelines', icon: Tags },
  { to: '/naming', key: 'nav.naming', icon: Tags },
]

/** 语言切换：两段式胶囊，点击直接切，状态存 localStorage */
function LangSwitch() {
  const { lang, setLang, t } = useI18n()
  return (
    <button
      type="button"
      onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
      aria-label={t('lang.switchTo')}
      title={t('lang.switchTo')}
      className="flex h-9 shrink-0 items-center gap-1 rounded-xl border border-line bg-elevated px-2 text-[11px] font-medium text-muted transition hover:text-ink"
    >
      <Languages size={13} />
      <span className={cn('rounded px-1 py-0.5 transition', lang === 'zh' && 'bg-accent-soft text-accent')}>中</span>
      <span className={cn('rounded px-1 py-0.5 transition', lang === 'en' && 'bg-accent-soft text-accent')}>EN</span>
    </button>
  )
}

export function Header() {
  const favorites = useAppStore((s) => s.favorites)
  const recipe = useAppStore((s) => s.recipe)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const { t, lang } = useI18n()
  const navRef = useRef<HTMLElement>(null)
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false })

  // 顶部导航的选中块跟着当前路由和文案宽度滑动；语言切换后也要重新量一次
  useLayoutEffect(() => {
    const measure = () => {
      const el = navRef.current?.querySelector<HTMLElement>('a[aria-current="page"]')
      if (!el) {
        setPill((prev) => ({ ...prev, ready: false }))
        return
      }
      setPill({ left: el.offsetLeft, width: el.offsetWidth, ready: true })
    }
    measure()
    window.addEventListener('resize', measure)
    const observer =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => measure())
    if (navRef.current) observer?.observe(navRef.current)
    let alive = true
    document.fonts?.ready.then(() => {
      if (alive) measure()
    })
    return () => {
      alive = false
      observer?.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [location.pathname, lang])
  const count = recipeCount(recipe)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur-xl">
      <div className="shell flex h-16 items-center gap-3">
        <Link to="/" className="flex shrink-0 items-center gap-2.5" onClick={() => setMobileOpen(false)}>
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-white shadow-[0_6px_16px_-6px_rgba(106,91,255,.9)]">
            <span className="font-mono text-[13px] font-bold tracking-tight">UM</span>
          </span>
          <span className="leading-none">
            <span className="block text-[15px] font-semibold tracking-tight text-ink">UI Muse</span>
            <span className="mt-0.5 hidden text-[10px] tracking-wide text-faint min-[1440px]:block">{t('brand.tagline')}</span>
          </span>
        </Link>

        <nav ref={navRef} className="relative ml-1.5 hidden items-center gap-0 xl:flex">
          <span
            aria-hidden
            className={cn(
              'pointer-events-none absolute bottom-0 top-0 rounded-lg bg-accent-soft',
              'transition-[left,width,opacity] duration-300 ease-[cubic-bezier(.22,1,.36,1)]',
              pill.ready ? 'opacity-100' : 'opacity-0',
            )}
            style={{ left: pill.left, width: pill.width }}
          />
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'relative z-10 rounded-lg px-2 py-1.5 text-[12.5px] font-medium transition-colors',
                  isActive ? 'text-accent' : 'text-muted hover:text-ink',
                )
              }
            >
              {t(item.key)}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <Link to="/wizard" className="hidden shrink-0 items-center gap-1 whitespace-nowrap rounded-xl bg-accent px-2 py-2 text-[12px] font-semibold text-white transition hover:opacity-90 xl:inline-flex">
            <Wand2 size={13} /> {t('action.wizard')}
          </Link>
          <SearchBox className="hidden w-[180px] xl:block min-[1440px]:w-[200px]" />
          <Link
            to="/recipe"
            className="relative flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-line bg-elevated px-2.5 text-[11.5px] font-medium text-muted transition hover:text-accent"
            title={t('action.recipeTitle')}
          >
            <Layers size={14} className={count ? 'text-accent' : undefined} />
            <span className="hidden sm:inline">{t('action.recipe')}</span>
            {count > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[9px] font-bold text-white">
                {count}
              </span>
            )}
          </Link>
          {SHOW_FAVORITES && (
            <Link
              to="/favorites"
              className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-elevated text-muted transition hover:text-ink"
              aria-label={t('action.favorites')}
              title={t('action.favorites')}
            >
              <Heart size={16} className={favorites.length ? 'text-accent' : undefined} />
              {favorites.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[9px] font-bold text-canvas">
                  {favorites.length}
                </span>
              )}
            </Link>
          )}
          <LangSwitch />
          <ThemeToggle />
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? t('action.closeMenu') : t('action.openMenu')}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-elevated text-muted xl:hidden"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      <div className="shell pb-3 xl:hidden">
        <SearchBox />
      </div>

      <Collapse open={mobileOpen} className="border-t border-line bg-surface xl:hidden">
        <div className="px-4 py-3">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-2 rounded-xl border px-3 py-2.5 text-[13px] font-medium',
                    isActive ? 'border-accent/40 bg-accent-soft text-accent' : 'border-line text-muted',
                  )
                }
              >
                <item.icon size={14} />
                {t(item.key)}
              </NavLink>
            ))}
            <NavLink
              to="/wizard"
              onClick={() => setMobileOpen(false)}
              className="col-span-2 flex items-center justify-center gap-2 rounded-xl bg-accent px-3 py-2.5 text-[13px] font-semibold text-white"
            >
              <Wand2 size={14} /> {t('action.wizardLong')}
            </NavLink>
          </div>
          <p className="mt-3 text-[11px] text-faint">
            {t('action.path')}：{location.pathname === '/' ? t('action.explorePage') : location.pathname}
          </p>
        </div>
      </Collapse>
    </header>
  )
}
