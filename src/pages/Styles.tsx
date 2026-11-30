import { Link } from 'react-router-dom'
import { ArrowRight, Palette } from 'lucide-react'
import { designStyles } from '@/data/styles'
import { ComponentPreview } from '@/components/preview'

export function StylesPage() {
  return (
    <div className="shell py-10">
      <div className="max-w-2xl">
        <p className="label-xs">Design Styles</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-[34px]">{designStyles.length} 种设计语言</h1>
        <p className="mt-3 text-[13.5px] leading-7 text-muted">
          风格不是贴图皮肤，而是圆角、边框、投影、字体与留白共同形成的语法。这里用同一批组件，
          展示 {designStyles.length} 种风格在细节决策上的差异，方便你在立项时快速选定方向。
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {designStyles.map((style, index) => (
          <Link
            key={style.id}
            to={`/styles/${style.id}`}
            className="group overflow-hidden rounded-2xl border border-line bg-surface transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lift"
          >
            <div className="relative grid h-[204px] grid-cols-2 border-b border-line">
              <div className="relative overflow-hidden border-r border-line">
                <ComponentPreview id="button" styleId={style.id} scale={0.78} />
              </div>
              <div className="relative overflow-hidden">
                <ComponentPreview id="input" styleId={style.id} scale={0.72} />
              </div>
              <span className="absolute left-3 top-3 rounded-md bg-canvas/70 px-1.5 py-0.5 font-mono text-[10px] text-ink/70 backdrop-blur-sm">
                0{index + 1}
              </span>
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-[16px] font-semibold text-ink">{style.name}</h2>
                  <p className="mt-0.5 font-mono text-[11px] text-faint">{style.nameEn}</p>
                </div>
                <span className="text-faint transition group-hover:translate-x-0.5 group-hover:text-accent">
                  <ArrowRight size={16} />
                </span>
              </div>
              <p className="mt-2.5 text-[12.5px] leading-6 text-muted">{style.description}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                <span className="chip">{style.category === 'system' ? '设计体系' : style.category === 'aesthetic' ? '视觉美学' : '产品调性'}</span>
                <span className="chip">{style.accessibility}</span>
                {style.features.slice(0, 2).map((feature) => (
                  <span key={feature} className="chip">
                    {feature}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-2 border-t border-line pt-3.5">
                <Palette size={12} className="text-faint" />
                <div className="flex gap-1">
                  {[
                    style.colorPalette.primary,
                    style.colorPalette.secondary,
                    style.colorPalette.background,
                    style.colorPalette.text,
                  ].map((color) => (
                    <span
                      key={color}
                      className="h-3.5 w-3.5 rounded-full border border-black/10"
                      style={{ background: color }}
                    />
                  ))}
                </div>
                <span className="ml-auto truncate text-[11px] text-faint">{style.representatives.join(' · ')}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
