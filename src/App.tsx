import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { useAppStore } from '@/store/useAppStore'
import { useI18n } from '@/i18n'

const HomePage = lazy(() => import('@/pages/Home').then((m) => ({ default: m.HomePage })))
const BrowsePage = lazy(() => import('@/pages/Browse').then((m) => ({ default: m.BrowsePage })))
const ComponentDetailPage = lazy(() => import('@/pages/ComponentDetail').then((m) => ({ default: m.ComponentDetailPage })))
const StylesPage = lazy(() => import('@/pages/Styles').then((m) => ({ default: m.StylesPage })))
const StyleDetailPage = lazy(() => import('@/pages/StyleDetail').then((m) => ({ default: m.StyleDetailPage })))
const NamingPage = lazy(() => import('@/pages/Naming').then((m) => ({ default: m.NamingPage })))
const FavoritesPage = lazy(() => import('@/pages/Favorites').then((m) => ({ default: m.FavoritesPage })))
const VariantsPage = lazy(() => import('@/pages/Variants').then((m) => ({ default: m.VariantsPage })))
const InteractionsPage = lazy(() => import('@/pages/Interactions').then((m) => ({ default: m.InteractionsPage })))
const StatesPage = lazy(() => import('@/pages/States').then((m) => ({ default: m.StatesPage })))
const PatternsPage = lazy(() => import('@/pages/Patterns').then((m) => ({ default: m.PatternsPage })))
const GuidelinesPage = lazy(() => import('@/pages/Guidelines').then((m) => ({ default: m.GuidelinesPage })))
const RecipePage = lazy(() => import('@/pages/Recipe').then((m) => ({ default: m.RecipePage })))
const WizardPage = lazy(() => import('@/pages/Wizard').then((m) => ({ default: m.WizardPage })))
const NotFoundPage = lazy(() => import('@/pages/NotFound').then((m) => ({ default: m.NotFoundPage })))

export default function App() {
  const theme = useAppStore((s) => s.theme)
  const { t } = useI18n()

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0b0c11' : '#fafafc')
  }, [theme])

  return (
    <Suspense fallback={<div className="shell py-24 text-center text-sm text-muted">{t('common.loading')}</div>}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="components" element={<BrowsePage />} />
          <Route path="component/:id" element={<ComponentDetailPage />} />
          <Route path="variants" element={<VariantsPage />} />
          <Route path="interactions" element={<InteractionsPage />} />
          <Route path="states" element={<StatesPage />} />
          <Route path="patterns" element={<PatternsPage />} />
          <Route path="guidelines" element={<GuidelinesPage />} />
          <Route path="recipe" element={<RecipePage />} />
          <Route path="wizard" element={<WizardPage />} />
          <Route path="styles" element={<StylesPage />} />
          <Route path="styles/:id" element={<StyleDetailPage />} />
          <Route path="naming" element={<NamingPage />} />
          <Route path="favorites" element={<FavoritesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
