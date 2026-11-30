import { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { HomePage } from '@/pages/Home'
import { BrowsePage } from '@/pages/Browse'
import { ComponentDetailPage } from '@/pages/ComponentDetail'
import { StylesPage } from '@/pages/Styles'
import { StyleDetailPage } from '@/pages/StyleDetail'
import { NamingPage } from '@/pages/Naming'
import { FavoritesPage } from '@/pages/Favorites'
import { VariantsPage } from '@/pages/Variants'
import { InteractionsPage } from '@/pages/Interactions'
import { RecipePage } from '@/pages/Recipe'
import { WizardPage } from '@/pages/Wizard'
import { NotFoundPage } from '@/pages/NotFound'
import { useAppStore } from '@/store/useAppStore'

export default function App() {
  const theme = useAppStore((s) => s.theme)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0b0c11' : '#fafafc')
  }, [theme])

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="components" element={<BrowsePage />} />
        <Route path="component/:id" element={<ComponentDetailPage />} />
        <Route path="variants" element={<VariantsPage />} />
        <Route path="interactions" element={<InteractionsPage />} />
        <Route path="recipe" element={<RecipePage />} />
        <Route path="wizard" element={<WizardPage />} />
        <Route path="styles" element={<StylesPage />} />
        <Route path="styles/:id" element={<StyleDetailPage />} />
        <Route path="naming" element={<NamingPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
