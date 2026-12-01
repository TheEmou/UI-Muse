import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { RecipeBar } from '@/components/ui/RecipeBar'
import { componentMap } from '@/data/components'
import { getStyle } from '@/data/styles'
import { useI18n } from '@/i18n'
import { pickName } from '@/i18n/labels'
import type { Lang } from '@/i18n'

const pageTitleKeys: Record<string, string> = {
  '/': 'meta.explore',
  '/components': 'meta.components',
  '/variants': 'meta.variants',
  '/interactions': 'meta.interactions',
  '/states': 'meta.states',
  '/patterns': 'meta.patterns',
  '/guidelines': 'meta.guidelines',
  '/recipe': 'meta.recipe',
  '/wizard': 'meta.wizard',
  '/styles': 'meta.styles',
  '/naming': 'meta.naming',
  '/favorites': 'meta.favorites',
}

const metadataFor = (pathname: string, lang: Lang, t: (key: string, vars?: Record<string, string | number>) => string) => {
  const componentMatch = pathname.match(/^\/component\/([^/]+)$/)
  if (componentMatch) {
    const component = componentMap[componentMatch[1]]
    if (component) {
      return {
        title: t('meta.componentTitle', {
          name: component.name,
          cn: component.nameCn,
        }).trim(),
        description: t('meta.componentDesc', { name: component.name, desc: component.description }),
      }
    }
  }
  const styleMatch = pathname.match(/^\/styles\/([^/]+)$/)
  if (styleMatch) {
    const style = getStyle(styleMatch[1])
    if (style.id === styleMatch[1]) {
      return {
        title: t('meta.styleTitle', { name: pickName(lang, style) }),
        description: style.description,
      }
    }
  }
  const titleKey = pageTitleKeys[pathname]
  const title = titleKey ? t(titleKey) : t('meta.notFound')
  return {
    title: t('meta.siteTitle', { title }),
    description: t('meta.siteDesc', { title }),
  }
}

export function AppLayout() {
  const { pathname } = useLocation()
  const { t, lang } = useI18n()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    const metadata = metadataFor(pathname, lang, t)
    document.title = metadata.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', metadata.description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', metadata.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', metadata.description)
  }, [pathname, lang, t])

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        {t('meta.skipToMain')}
      </a>
      <Header />
      <main id="main" className="flex-1">
        {/* 翻页时内容淡入上移：路由变化换 key，重挂载即播一次入场 */}
        <div key={pathname} className="animate-fade-up">
          <Outlet />
        </div>
      </main>
      <Footer />
      <RecipeBar />
    </div>
  )
}
