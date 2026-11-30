import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  Heart,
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
import { ThemeToggle } from './ThemeToggle'
import { useAppStore, recipeCount } from '@/store/useAppStore'
import { cn } from '@/lib/utils'

const navItems = [
  { to: '/', label: '探索', icon: Sparkles },
  { to: '/components', label: '组件库', icon: LayoutGrid },
  { to: '/variants', label: '变体', icon: Layers },
  { to: '/interactions', label: '交互', icon: MousePointerClick },
  { to: '/styles', label: '风格', icon: Palette },
  { to: '/states', label: '状态', icon: ShieldCheck },
  { to: '/patterns', label: '页面', icon: PanelsTopLeft },
  { to: '/guidelines', label: '指南', icon: Tags },
  { to: '/naming', label: '命名', icon: Tags },
]

export function Header() {
  const favorites = useAppStore((s) => s.favorites)
  const recipe = useAppStore((s) => s.recipe)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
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
            <span className="mt-0.5 block text-[10px] tracking-wide text-faint">组件命名与风格参考</span>
          </span>
        </Link>

        <nav className="ml-2 hidden items-center gap-0.5 xl:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-2 py-1.5 text-[12.5px] font-medium transition',
                  isActive ? 'bg-accent-soft text-accent' : 'text-muted hover:bg-elevated hover:text-ink',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link to="/wizard" className="hidden items-center gap-1.5 rounded-xl bg-accent px-3 py-2 text-[12px] font-semibold text-white transition hover:opacity-90 xl:inline-flex">
            <Wand2 size={13} /> 定调向导
          </Link>
          <SearchBox className="hidden w-[200px] xl:block" />
          <Link
            to="/recipe"
            className="relative flex h-9 items-center gap-1.5 rounded-xl border border-line bg-elevated px-2.5 text-[11.5px] font-medium text-muted transition hover:text-accent"
            title="我的配方"
          >
            <Layers size={14} className={count ? 'text-accent' : undefined} />
            <span className="hidden sm:inline">配方</span>
            {count > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[9px] font-bold text-white">
                {count}
              </span>
            )}
          </Link>
          <Link
            to="/favorites"
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-elevated text-muted transition hover:text-ink"
            aria-label="我的收藏"
            title="我的收藏"
          >
            <Heart size={16} className={favorites.length ? 'text-accent' : undefined} />
            {favorites.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[9px] font-bold text-canvas">
                {favorites.length}
              </span>
            )}
          </Link>
          <ThemeToggle />
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="打开菜单"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-elevated text-muted xl:hidden"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      <div className="shell pb-3 xl:hidden">
        <SearchBox />
      </div>

      {mobileOpen && (
        <div className="border-t border-line bg-surface px-4 py-3 xl:hidden">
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
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/wizard"
              onClick={() => setMobileOpen(false)}
              className="col-span-2 flex items-center justify-center gap-2 rounded-xl bg-accent px-3 py-2.5 text-[13px] font-semibold text-white"
            >
              <Wand2 size={14} /> 定调向导 · 四步生成提示词
            </NavLink>
          </div>
          <p className="mt-3 text-[11px] text-faint">
            当前路径：{location.pathname === '/' ? '探索页' : location.pathname}
          </p>
        </div>
      )}
    </header>
  )
}
