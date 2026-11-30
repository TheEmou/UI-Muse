import { useEffect, useState, type ReactNode } from 'react'
import { getStyle } from '@/data/styles'
import { componentMap } from '@/data/components'
import { PreviewFrame } from './PreviewFrame'

type PreviewRegistry = Record<string, () => JSX.Element>
type RegistryLoader = () => Promise<PreviewRegistry>

const registryCache = new Map<RegistryLoader, Promise<PreviewRegistry>>()

const loadRegistry = (loader: RegistryLoader) => {
  const cached = registryCache.get(loader)
  if (cached) return cached
  const pending = loader()
  registryCache.set(loader, pending)
  return pending
}

const useRegistry = (loader: RegistryLoader) => {
  const [registry, setRegistry] = useState<PreviewRegistry>()
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let active = true
    setRegistry(undefined)
    setFailed(false)
    loadRegistry(loader)
      .then((loaded) => {
        if (active) setRegistry(loaded)
      })
      .catch(() => {
        if (active) setFailed(true)
      })
    return () => {
      active = false
    }
  }, [loader])
  return { registry, failed }
}

const componentLoaders: Record<string, RegistryLoader> = {
  general: () => import('./general').then((m) => m.generalPreviews),
  data: () => import('./data').then((m) => m.dataPreviews),
  feedback: () => import('./feedback').then((m) => m.feedbackPreviews),
  mobile: () => import('./mobile').then((m) => m.mobilePreviews),
}

const loadVariants: RegistryLoader = () => import('./variants').then((m) => m.variantPreviews)
const loadInteractions: RegistryLoader = () => import('./interactions').then((m) => m.interactionPreviews)
const loadStates: RegistryLoader = () => import('./state').then((m) => m.statePreviews)
const loadPatterns: RegistryLoader = () => import('./patterns').then((m) => m.patternPreviews)

const fallback = (label = '预览加载中…'): ReactNode => <div className="pv-panel px-4 py-3 text-[11px] pv-muted">{label}</div>

interface PreviewProps {
  id: string
  styleId?: string
  scale?: number
  className?: string
}

const registryForComponent = (id: string) => {
  const category = componentMap[id]?.category ?? 'general'
  if (category === 'general' || category === 'layout' || category === 'form') return componentLoaders.general
  if (category === 'data' || category === 'navigation') return componentLoaders.data
  if (category === 'feedback' || category === 'business') return componentLoaders.feedback
  return componentLoaders.mobile
}

export function ComponentPreview({ id, styleId = 'business', scale = 1, className }: PreviewProps) {
  const { registry, failed } = useRegistry(registryForComponent(id))
  const render = registry?.[id]
  return (
    <PreviewFrame style={getStyle(styleId)} scale={scale} className={className}>
      {render ? render() : fallback(failed ? '预览加载失败' : undefined)}
    </PreviewFrame>
  )
}

export function VariantPreview({ id, styleId = 'business', scale = 1, className }: PreviewProps) {
  const { registry, failed } = useRegistry(loadVariants)
  const render = registry?.[id]
  return (
    <PreviewFrame style={getStyle(styleId)} scale={scale} className={className}>
      {render ? render() : fallback(failed ? '预览加载失败' : undefined)}
    </PreviewFrame>
  )
}

export function InteractionPreview({ id, styleId = 'business', scale = 1, className }: PreviewProps) {
  const { registry, failed } = useRegistry(loadInteractions)
  const render = registry?.[id]
  return (
    <PreviewFrame style={getStyle(styleId)} scale={scale} className={className}>
      {render ? render() : fallback(failed ? '预览加载失败' : undefined)}
    </PreviewFrame>
  )
}

export function StatePreview({ id, styleId = 'business', scale = 1, className }: PreviewProps) {
  const { registry, failed } = useRegistry(loadStates)
  const render = registry?.[id]
  return (
    <PreviewFrame style={getStyle(styleId)} scale={scale} className={className}>
      {render ? render() : fallback(failed ? '预览加载失败' : undefined)}
    </PreviewFrame>
  )
}

export function PatternPreview({ id, styleId = 'business', scale = 1, className }: PreviewProps) {
  const { registry, failed } = useRegistry(loadPatterns)
  const render = registry?.[id]
  return (
    <PreviewFrame style={getStyle(styleId)} scale={scale} className={className}>
      {render ? render() : fallback(failed ? '预览加载失败' : undefined)}
    </PreviewFrame>
  )
}

export { PreviewFrame }
