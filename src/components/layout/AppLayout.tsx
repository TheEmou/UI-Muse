import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { RecipeBar } from '@/components/ui/RecipeBar'
import { componentMap } from '@/data/components'
import { getStyle } from '@/data/styles'

const pageTitles: Record<string, string> = {
  '/': '探索',
  '/components': '组件库',
  '/variants': '形态变体库',
  '/interactions': '交互模式库',
  '/states': '组件状态矩阵',
  '/patterns': '页面范式',
  '/guidelines': '避坑与无障碍指南',
  '/recipe': '我的配方',
  '/wizard': '定调向导',
  '/styles': '设计风格',
  '/naming': '命名对照',
  '/favorites': '我的收藏',
}

const metadataFor = (pathname: string) => {
  const componentMatch = pathname.match(/^\/component\/([^/]+)$/)
  if (componentMatch) {
    const component = componentMap[componentMatch[1]]
    if (component) {
      return {
        title: `${component.name} ${component.nameCn} · 组件参考`,
        description: `${component.description} 查看 ${component.name} 的命名、风格、形态变体与相关交互。`,
      }
    }
  }
  const styleMatch = pathname.match(/^\/styles\/([^/]+)$/)
  if (styleMatch) {
    const style = getStyle(styleMatch[1])
    if (style.id === styleMatch[1]) {
      return { title: `${style.name} · 设计风格`, description: style.description }
    }
  }
  const title = pageTitles[pathname] ?? '页面未找到'
  return {
    title: `${title} · UI Muse`,
    description: `UI Muse ${title}：组件命名、形态变体、交互参数与设计风格参考。`,
  }
}

export function AppLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    const metadata = metadataFor(pathname)
    document.title = metadata.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', metadata.description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', metadata.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', metadata.description)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        跳到主要内容
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <RecipeBar />
    </div>
  )
}
