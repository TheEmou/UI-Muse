import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { getStyle } from '@/data/styles'
import { componentMap } from '@/data/components'
import { PreviewFrame } from './PreviewFrame'
import type { PreviewDevice } from './device'

export type { PreviewDevice }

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
const loadOptions: RegistryLoader = () => import('./options').then((m) => m.optionPreviews)
const loadStates: RegistryLoader = () => import('./state').then((m) => m.statePreviews)
const loadPatterns: RegistryLoader = () => import('./patterns').then((m) => m.patternPreviews)
const loadComponentsMobile: RegistryLoader = () => import('./componentsMobile').then((m) => m.mobileComponentPreviews)
const loadPatternsMobile: RegistryLoader = () => import('./patternsMobile').then((m) => m.mobilePatternPreviews)

const fallback = (label = '预览加载中…'): ReactNode => <div className="pv-panel px-4 py-3 text-[11px] pv-muted">{label}</div>

/** 按端挑注册表：移动端优先用手机布局，没有对应条目时回落到桌面骨架 */
function RegistryPreview({
  id,
  loader,
  mobileLoader,
  device,
}: {
  id: string
  loader: RegistryLoader
  mobileLoader?: RegistryLoader
  device: PreviewDevice
}) {
  const desktop = useRegistry(loader)
  const mobile = useRegistry(mobileLoader ?? loader)
  const wantsMobile = device === 'mobile' && Boolean(mobileLoader)
  const mobileReady = mobile.registry !== undefined
  const render = (wantsMobile ? mobile.registry?.[id] : undefined) ?? desktop.registry?.[id]

  if (render) return <>{render()}</>
  const loading = wantsMobile ? !mobileReady || !desktop.registry : !desktop.registry
  return <>{fallback(loading ? undefined : desktop.failed || mobile.failed ? '预览加载失败' : undefined)}</>
}

interface PreviewProps {
  id: string
  styleId?: string
  /** 该风格下选定的配色组，缺省用风格自带配色 */
  paletteId?: string | null
  scale?: number
  /** 容器尺寸不固定时用 fit 自动缩放 */
  fit?: boolean
  padding?: 'normal' | 'tight'
  device?: PreviewDevice
  className?: string
}

const registryForComponent = (id: string) => {
  const category = componentMap[id]?.category ?? 'general'
  if (category === 'general' || category === 'layout' || category === 'form') return componentLoaders.general
  if (category === 'data' || category === 'navigation') return componentLoaders.data
  if (category === 'feedback' || category === 'business') return componentLoaders.feedback
  return componentLoaders.mobile
}

export function ComponentPreview({ id, styleId = 'business', paletteId = null, scale = 1, fit = false, padding = 'normal', device = 'desktop', className }: PreviewProps) {
  return (
    <PreviewFrame style={getStyle(styleId, paletteId)} scale={scale} fit={fit} padding={padding} className={className}>
      <RegistryPreview id={id} loader={registryForComponent(id)} mobileLoader={loadComponentsMobile} device={device} />
    </PreviewFrame>
  )
}

export function VariantPreview({ id, styleId = 'business', paletteId = null, scale = 1, fit = false, padding = 'normal', device = 'desktop', className }: PreviewProps) {
  return (
    <PreviewFrame style={getStyle(styleId, paletteId)} scale={scale} fit={fit} padding={padding} className={className}>
      <RegistryPreview id={id} loader={loadVariants} device={device} />
    </PreviewFrame>
  )
}

export function InteractionPreview({ id, styleId = 'business', paletteId = null, scale = 1, fit = false, padding = 'normal', device = 'desktop', className }: PreviewProps) {
  return (
    <PreviewFrame style={getStyle(styleId, paletteId)} scale={scale} fit={fit} padding={padding} className={className}>
      <RegistryPreview id={id} loader={loadInteractions} device={device} />
    </PreviewFrame>
  )
}

/** 可选项示意：在变体骨架上叠加一项能力，用来看「多了什么」 */
export function OptionPreview({ id, styleId = 'business', paletteId = null, scale = 1, fit = false, padding = 'normal', device = 'desktop', className }: PreviewProps) {
  return (
    <PreviewFrame style={getStyle(styleId, paletteId)} scale={scale} fit={fit} padding={padding} className={className}>
      <RegistryPreview id={id} loader={loadOptions} device={device} />
    </PreviewFrame>
  )
}

export function StatePreview({ id, styleId = 'business', paletteId = null, scale = 1, fit = false, padding = 'normal', device = 'desktop', className }: PreviewProps) {
  return (
    <PreviewFrame style={getStyle(styleId, paletteId)} scale={scale} fit={fit} padding={padding} className={className}>
      <RegistryPreview id={id} loader={loadStates} device={device} />
    </PreviewFrame>
  )
}

export function PatternPreview({ id, styleId = 'business', paletteId = null, scale = 1, fit = false, padding = 'normal', device = 'desktop', className }: PreviewProps) {
  return (
    <PreviewFrame style={getStyle(styleId, paletteId)} scale={scale} fit={fit} padding={padding} className={className}>
      <RegistryPreview id={id} loader={loadPatterns} mobileLoader={loadPatternsMobile} device={device} />
    </PreviewFrame>
  )
}

const LazyStylePage = lazy(() => import('./stylePage').then((m) => ({ default: m.StylePagePreview })))

/** 风格整页预览：同一个工作台页面，在各风格令牌下重绘一次，用来看配色/圆角/字阶/密度 */
export function StylePageFrame({
  styleId = 'business',
  paletteId = null,
  fit = false,
  padding = 'normal',
  device = 'desktop',
  className,
}: Omit<PreviewProps, 'id' | 'scale'>) {
  return (
    <PreviewFrame style={getStyle(styleId, paletteId)} fit={fit} padding={padding} className={className}>
      <Suspense fallback={fallback()}>
        <LazyStylePage device={device} />
      </Suspense>
    </PreviewFrame>
  )
}

export { PreviewFrame }
