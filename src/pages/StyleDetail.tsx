import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Code2, Download, Layers, TriangleAlert, Type } from 'lucide-react'
import { designStyles, getStyle } from '@/data/styles'
import { components } from '@/data/components'
import { platformLabels } from '@/data/categories'
import { ComponentCard } from '@/components/ui/ComponentCard'
import { ComponentPreview } from '@/components/preview'
import { CopyButton } from '@/components/ui/CopyButton'
import { buildStyleCode, styleCodeFormats, type StyleCodeFormatId } from '@/lib/styleCode'
import { downloadFile } from '@/lib/utils'
import type { DesignStyle } from '@/types'

const VISIBLE_STEP = 12

const categoryLabels: Record<DesignStyle['category'], string> = {
  system: '设计体系',
  aesthetic: '视觉美学',
  tone: '产品调性',
}

const accessibilityLabels: Record<DesignStyle['accessibility'], string> = {
  AA: 'WCAG AA',
  'AA-large': 'AA（大文本）',
  review: '需对比度复核',
}

const motionLabels: Record<DesignStyle['motion'], string> = {
  minimal: '极简动效',
  subtle: '细微动效',
  expressive: '表现力动效',
}

export function StyleDetailPage() {
  const { id = '' } = useParams()
  const style = getStyle(id)
  const [visible, setVisible] = useState(VISIBLE_STEP)
  const [exportFormat, setExportFormat] = useState<StyleCodeFormatId>('css')
  const [downloadNotice, setDownloadNotice] = useState('')
  const exists = designStyles.some((s) => s.id === id)

  useEffect(() => {
    setVisible(VISIBLE_STEP)
    setExportFormat('css')
    setDownloadNotice('')
  }, [id])

  if (!exists) {
    return (
      <div className="shell py-24 text-center">
        <p className="font-mono text-sm text-faint">404 / Style Not Found</p>
        <h1 className="mt-3 text-2xl font-semibold">这种风格还没被收录</h1>
        <Link to="/styles" className="btn-primary mt-6">
          浏览全部风格
        </Link>
      </div>
    )
  }

  const showcase = ['button', 'input', 'table', 'card']
  const currentIndex = designStyles.findIndex((s) => s.id === style.id)
  const nextStyle = designStyles[(currentIndex + 1) % designStyles.length]
  const activeFormat = styleCodeFormats.find((format) => format.id === exportFormat) ?? styleCodeFormats[0]
  const code = buildStyleCode(exportFormat, style)
  const filename = `${style.id}.${activeFormat.fileSuffix}`
  const metadata = [
    { label: '风格分类', value: categoryLabels[style.category] },
    { label: '适用平台', value: style.platforms.map((platform) => platformLabels[platform]).join(' / ') },
    { label: '无障碍', value: accessibilityLabels[style.accessibility] },
    { label: '动效强度', value: motionLabels[style.motion] },
  ]

  const downloadCode = () => {
    downloadFile(filename, code, activeFormat.mime)
    setDownloadNotice(`已下载 ${filename}`)
  }

  return (
    <div>
      {/* Banner */}
      <section className="relative overflow-hidden border-b border-line" style={{ background: style.stage }}>
        <div className="shell relative py-6 lg:py-10">
          <div className="rounded-3xl border border-line bg-surface/95 p-5 shadow-lift backdrop-blur-2xl sm:p-7 lg:p-8">
          <nav className="flex items-center gap-1.5 text-[11px] text-muted">
            <Link to="/" className="hover:text-accent">
              首页
            </Link>
            <span>/</span>
            <Link to="/styles" className="hover:text-accent">
              风格专题
            </Link>
            <span>/</span>
            <span className="text-ink">{style.name}</span>
          </nav>

          <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">{style.nameEn}</p>
              <h1 className="mt-2 text-[30px] font-semibold tracking-tight text-ink sm:text-[38px]">{style.name}</h1>
              <p className="mt-2 text-[14px] text-muted">{style.tagline}</p>
              <p className="mt-4 max-w-2xl text-[13px] leading-7 text-muted">{style.description}</p>

              <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
                {metadata.map((item) => (
                  <div key={item.label} className="bg-surface/95 px-3 py-2.5">
                    <dt className="text-[10.5px] text-faint">{item.label}</dt>
                    <dd className="mt-1 text-[12px] font-medium text-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex flex-wrap gap-2">
                {style.keywords.map((keyword) => (
                  <span key={keyword} className="rounded-full border border-line bg-surface/80 px-2.5 py-1 text-[11px] text-muted">
                    #{keyword}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <Link to={`/components?style=${style.id}`} className="btn-primary">
                  浏览该风格全部组件 <ArrowRight size={14} />
                </Link>
                <Link to={`/styles/${nextStyle.id}`} className="btn-ghost">
                  下一风格：{nextStyle.name}
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {showcase.map((componentId) => (
                <div
                  key={componentId}
                  className="relative h-[132px] overflow-hidden rounded-xl border border-line bg-surface/70"
                >
                  <ComponentPreview id={componentId} styleId={style.id} scale={0.78} />
                </div>
              ))}
            </div>
          </div>
          </div>
        </div>
      </section>

      <div className="shell py-10">
        {/* 规范说明 */}
        <div className="grid gap-4 lg:grid-cols-3">
          <section className="rounded-2xl border border-line bg-surface p-5">
            <p className="flex items-center gap-2 text-[13px] font-semibold text-ink">
              <Check size={14} className="text-accent" /> 关键特征
            </p>
            <ul className="mt-3 space-y-2">
              {style.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-[12.5px] leading-5 text-muted">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {feature}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-line bg-surface p-5">
            <p className="flex items-center gap-2 text-[13px] font-semibold text-ink">
              <Layers size={14} className="text-accent" /> 代表配色
            </p>
            <div className="mt-3 space-y-2">
              {[
                ['主色 Primary', style.colorPalette.primary],
                ['辅助色 Secondary', style.colorPalette.secondary],
                ['背景 Background', style.colorPalette.background],
                ['表面 Surface', style.colorPalette.surface],
                ['文字 Text', style.colorPalette.text],
              ].map(([label, color]) => (
                <div key={label} className="flex items-center gap-2.5">
                  <span
                    className="h-5 w-5 shrink-0 rounded border border-black/10"
                    style={{ background: color }}
                  />
                  <span className="flex-1 text-[11.5px] text-muted">{label}</span>
                  <code className="font-mono text-[10.5px] text-faint">{color}</code>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-surface p-5">
            <p className="flex items-center gap-2 text-[13px] font-semibold text-ink">
              <Type size={14} className="text-accent" /> 字体建议
            </p>
            <p className="mt-3 text-[12.5px] leading-6 text-muted">{style.fontHint}</p>
            <p className="label-xs mt-4">代表产品</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {style.representatives.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <section className="rounded-2xl border border-line bg-surface p-5">
            <p className="flex items-center gap-2 text-[13px] font-semibold text-ink">
              <Check size={14} className="text-accent" /> 适合场景
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {style.bestFor.map((item) => (
                <li key={item} className="rounded-lg bg-canvas px-2.5 py-1.5 text-[12px] text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-2xl border border-line bg-surface p-5">
            <p className="flex items-center gap-2 text-[13px] font-semibold text-ink">
              <TriangleAlert size={14} className="text-accent" /> 使用边界
            </p>
            <p className="mt-3 text-[12.5px] leading-6 text-muted">{style.avoid}</p>
          </section>
        </div>

        {/* 同源代码导出 */}
        <section id="code-export" className="mt-10 scroll-mt-24" aria-labelledby="code-export-title">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="label-xs">Token-based code export</p>
              <h2 id="code-export-title" className="section-title mt-2">导出 {style.name}</h2>
            </div>
            <p className="max-w-xl text-[11.5px] leading-5 text-faint">
              五种格式均由同一份 style.tokens 生成；Button 仅提供原生按钮样式，不包含加载、提交或业务状态。
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2" aria-label="选择代码导出格式">
            {styleCodeFormats.map((format) => (
              <button
                key={format.id}
                type="button"
                aria-pressed={exportFormat === format.id}
                onClick={() => {
                  setExportFormat(format.id)
                  setDownloadNotice('')
                }}
                className={`min-h-11 rounded-lg border px-3 py-2 text-[12px] font-medium transition sm:min-h-0 ${
                  exportFormat === format.id
                    ? 'border-accent bg-accent-soft text-accent'
                    : 'border-line bg-surface text-muted hover:text-ink'
                }`}
              >
                {format.label}
              </button>
            ))}
          </div>

          <div className="mt-3 overflow-hidden rounded-2xl border border-line bg-[#0f1117]">
            <div className="flex flex-wrap items-center gap-2 border-b border-white/10 px-3 py-2.5">
              <Code2 size={14} className="text-white/50" />
              <code className="min-w-0 flex-1 truncate font-mono text-[11px] text-white/60">{filename}</code>
              <CopyButton text={code} label="复制代码" className="border-white/15 bg-white/5 text-white/75 hover:text-white" />
              <button type="button" onClick={downloadCode} className="btn-ghost min-h-11 sm:min-h-0">
                <Download size={13} /> 下载
              </button>
            </div>
            <pre tabIndex={0} aria-label={`${activeFormat.label} 代码`} className="max-h-[380px] min-h-[240px] overflow-auto p-4 font-mono text-[11.5px] leading-6 text-[#d7dae2]">
              <code>{code}</code>
            </pre>
          </div>
          <p className="mt-2 min-h-5 text-[11px] text-faint" aria-live="polite">
            {downloadNotice || 'Tailwind 输出的是 theme.extend 片段；JSON 包含完整风格元信息与令牌。'}
          </p>
        </section>

        {/* 组件列表 */}
        <div className="mt-10 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="label-xs">Components in this style</p>
            <h2 className="section-title mt-2">{style.name} · 全部组件</h2>
          </div>
          <p className="text-[11.5px] text-faint">
            共 {components.length} 个组件，已展示 {Math.min(visible, components.length)} 个
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {components.slice(0, visible).map((component) => (
            <ComponentCard key={component.id} component={component} styleId={style.id} variant="compact" />
          ))}
        </div>

        {visible < components.length && (
          <div className="mt-8 text-center">
            <button onClick={() => setVisible((v) => v + VISIBLE_STEP)} className="btn-ghost">
              加载更多组件
            </button>
          </div>
        )}

        <div className="mt-10">
          <Link to="/styles" className="inline-flex items-center gap-1.5 text-[12px] text-muted hover:text-accent">
            <ArrowLeft size={13} /> 返回风格专题
          </Link>
        </div>
      </div>
    </div>
  )
}
