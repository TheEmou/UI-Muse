import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { InteractionPreview } from './index'
import { usePaletteId } from './palette'
import { useI18n } from '@/i18n'
import type { PreviewDevice } from './device'
import './InteractionDemo.css'

interface InteractionDemoProps {
  id: string
  styleId?: string
  scale?: number
  device?: PreviewDevice
  className?: string
}

export function InteractionDemo({ id, styleId = 'business', scale = 1, device = 'desktop', className = '' }: InteractionDemoProps) {
  const ref = useRef<HTMLDivElement>(null)
  const paletteId = usePaletteId()
  const { t } = useI18n()
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(true)
  const [replay, setReplay] = useState(0)

  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const stopClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    event.stopPropagation()
  }

  return (
    <div ref={ref} data-paused={paused || !visible} className={`relative h-full w-full ${className}`}>
      <InteractionPreview key={replay} id={id} styleId={styleId} paletteId={paletteId} scale={scale} device={device} />
      <div className="absolute bottom-2 right-2 z-10 flex items-center gap-1 rounded-lg border border-line bg-canvas/90 p-0.5 backdrop-blur-sm">
        <button
          type="button"
          onClick={(event) => { stopClick(event); setPaused((value) => !value) }}
          aria-label={paused ? t('ui.playMotion') : t('ui.pauseMotion')}
          title={paused ? t('ui.play') : t('ui.pause')}
          className="flex h-11 w-11 items-center justify-center rounded text-muted transition hover:bg-elevated hover:text-ink sm:h-7 sm:w-7"
        >
          {paused ? <Play size={11} /> : <Pause size={11} />}
        </button>
        <button
          type="button"
          onClick={(event) => { stopClick(event); setPaused(false); setReplay((value) => value + 1) }}
          aria-label={t('ui.replayMotion')}
          title={t('ui.replay')}
          className="flex h-11 w-11 items-center justify-center rounded text-muted transition hover:bg-elevated hover:text-ink sm:h-7 sm:w-7"
        >
          <RotateCcw size={11} />
        </button>
      </div>
    </div>
  )
}
