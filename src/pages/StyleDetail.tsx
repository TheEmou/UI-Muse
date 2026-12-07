import { useEffect, useState, type CSSProperties } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Code2, Download, Gauge, Layers, ListChecks, PaintBucket, TriangleAlert, Type } from 'lucide-react'
import { designStyles, getPalette, getStyle } from '@/data/styles'
import { components } from '@/data/components'
import { ComponentCard } from '@/components/ui/ComponentCard'
import { ComponentPreview } from '@/components/preview'
import { CopyButton } from '@/components/ui/CopyButton'
import { buildStyleCode, styleCodeFormats, type StyleCodeFormatId } from '@/lib/styleCode'
import { buildStylePrompt } from '@/lib/prompt'
import { semanticColorSet, semanticKeys } from '@/lib/semanticColor'
import { useI18n } from '@/i18n'
import { labelsFor, pickName } from '@/i18n/labels'
import { downloadFile } from '@/lib/utils'

const VISIBLE_STEP = 12

export function StyleDetailPage() {
  const { id = '' } = useParams()
  const style = getStyle(id)
  const [visible, setVisible] = useState(VISIBLE_STEP)
  const [paletteId, setPaletteId] = useState<string | null>(null)
  const [exportFormat, setExportFormat] = useState<StyleCodeFormatId>('css')
  const [downloadNotice, setDownloadNotice] = useState('')
  const exists = designStyles.some((s) => s.id === id)
  const { t, lang } = useI18n()
  const labels = labelsFor(lang)

  useEffect(() => {
    setVisible(VISIBLE_STEP)
    setPaletteId(null)
    setExportFormat('css')
    setDownloadNotice('')
  }, [id])

  if (!exists) {
    return (
      <div className="shell py-24 text-center">
        <p className="font-mono text-sm text-faint">404 / Style Not Found</p>
        <h1 className="mt-3 text-2xl font-semibold">{t('styleDetail.notFoundTitle')}</h1>
        <Link to="/styles" className="btn-primary mt-6">
          {t('styleDetail.browseAll')}
        </Link>
      </div>
    )
  }

  const showcase = ['button', 'input', 'table', 'card']
  const palettes = style.palettes ?? []
  const shown = getStyle(style.id, paletteId)
  const activePalette = getPalette(style.id, paletteId)
  const paletteName = (palette: { name: string; nameEn: string }) =>
    lang === 'en' ? palette.nameEn || palette.name : palette.name
  const semantics = semanticColorSet(shown.tokens)
  const semanticLabels = {
    success: t('styleDetail.colorSuccess'),
    warning: t('styleDetail.colorWarning'),
    danger: t('styleDetail.colorDanger'),
    info: t('styleDetail.colorInfo'),
  }
  const currentIndex = designStyles.findIndex((s) => s.id === style.id)
  const nextStyle = designStyles[(currentIndex + 1) % designStyles.length]
  const activeFormat = styleCodeFormats.find((format) => format.id === exportFormat) ?? styleCodeFormats[0]
  const code = buildStyleCode(exportFormat, shown)
  const filename = `${style.id}${paletteId ? `-${paletteId}` : ''}.${activeFormat.fileSuffix}`
  const promptText = buildStylePrompt(style.id, paletteId)
  const metadata = [
    { label: t('styleDetail.metaCategory'), value: labels.styleCategory[style.category] },
    { label: t('styleDetail.metaPlatforms'), value: style.platforms.map((platform) => labels.platform[platform]).join(' / ') },
    { label: t('styleDetail.metaAccessibility'), value: labels.accessibility[style.accessibility] },
    { label: t('styleDetail.metaMotion'), value: labels.motion[style.motion] },
  ]

  const downloadCode = () => {
    downloadFile(filename, code, activeFormat.mime)
    setDownloadNotice(t('styleDetail.downloaded', { name: filename }))
  }

  return (
    <div>
      {/* Banner */}
      <section className="relative overflow-hidden border-b border-line" style={{ background: style.stage }}>
        <div className="shell relative py-6 lg:py-10">
          <div className="rounded-3xl border border-line bg-surface/95 p-5 shadow-lift backdrop-blur-2xl sm:p-7 lg:p-8">
          <nav className="flex items-center gap-1.5 text-[11px] text-muted">
            <Link to="/" className="hover:text-accent">
              {t('common.home')}
            </Link>
            <span>/</span>
            <Link to="/styles" className="hover:text-accent">
              {t('styleDetail.breadcrumb')}
            </Link>
            <span>/</span>
            <span className="text-ink">{pickName(lang, style)}</span>
          </nav>

          <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
                {lang === 'en' ? 'Design language' : style.nameEn}
              </p>
              <h1 className="mt-2 text-[30px] font-semibold tracking-tight text-ink sm:text-[38px]">
                {pickName(lang, style)}
              </h1>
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

              {palettes.length > 0 && (
                <div className="mt-5 rounded-xl border border-line bg-canvas/70 p-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <PaintBucket size={12} className="text-accent" />
                    <span className="text-[11.5px] font-semibold text-ink">{t('styleDetail.paletteSwitch')}</span>
                    <span className="ml-auto text-[10.5px] text-faint">
                      {activePalette ? paletteName(activePalette) : t('styleDetail.paletteDefault')}
                    </span>
                  </div>
                  <div
                    className="mt-2 flex flex-wrap items-center gap-1.5"
                    role="group"
                    aria-label={t('styleDetail.paletteSwitch')}
                  >
                    <button
                      type="button"
                      onClick={() => setPaletteId(null)}
                      aria-pressed={paletteId === null}
                      title={t('styleDetail.paletteDefault')}
                      className={`flex h-7 items-center gap-1.5 rounded-full border px-2 transition ${
                        paletteId === null
                          ? 'border-accent bg-accent-soft ring-1 ring-accent/30'
                          : 'border-line bg-surface hover:border-accent/50'
                      }`}
                    >
                      <span className="flex">
                        {[style.colorPalette.primary, style.colorPalette.secondary, style.colorPalette.background].map(
                          (color, index) => (
                            <span
                              key={index}
                              className="-ml-1 h-3 w-3 rounded-full border border-white/70 first:ml-0"
                              style={{ background: color }}
                            />
                          ),
                        )}
                      </span>
                      <span className="text-[10.5px] font-medium text-ink">{t('styleDetail.paletteDefault')}</span>
                    </button>
                    {palettes.map((palette) => {
                      const on = paletteId === palette.id
                      return (
                        <button
                          key={palette.id}
                          type="button"
                          onClick={() => setPaletteId(palette.id)}
                          aria-pressed={on}
                          title={`${paletteName(palette)} — ${lang === 'en' ? palette.noteEn || palette.note : palette.note}`}
                          className={`flex h-7 items-center gap-1.5 rounded-full border px-2 transition ${
                            on
                              ? 'border-accent bg-accent-soft ring-1 ring-accent/30'
                              : 'border-line bg-surface hover:border-accent/50'
                          }`}
                        >
                          <span className="h-3 w-3 rounded-full border border-black/10" style={{ background: palette.primary }} />
                          <span className="text-[10.5px] font-medium text-ink">{paletteName(palette)}</span>
                        </button>
                      )
                    })}
                  </div>
                  <p className="mt-2 text-[10px] leading-4 text-faint">
                    {activePalette
                      ? lang === 'en'
                        ? activePalette.noteEn || activePalette.note
                        : activePalette.note
                      : t('styleDetail.paletteScope')}
                  </p>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <Link to={`/components?style=${style.id}`} className="btn-primary">
                  {t('styleDetail.browseAllComponents')} <ArrowRight size={14} />
                </Link>
                <CopyButton text={promptText} label={t('styleDetail.copyPrompt')} />
                <Link to={`/styles/${nextStyle.id}`} className="btn-ghost">
                  {t('styleDetail.nextStyle', { name: pickName(lang, nextStyle) })}
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {showcase.map((componentId) => (
                <div
                  key={componentId}
                  className="relative h-[132px] overflow-hidden rounded-xl border border-line bg-surface/70"
                >
                  <ComponentPreview id={componentId} styleId={style.id} paletteId={paletteId} scale={0.78} />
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
              <Check size={14} className="text-accent" /> {t('styleDetail.features')}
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

          <section
            className="rounded-2xl border border-line bg-surface p-5"
            style={
              {
                // 派生色要在页面里也能算：把当前风格的表面与描边挂成变量，color-mix 才有基准
                '--pv-surface': shown.tokens.surface,
                '--pv-line': shown.tokens.line,
              } as CSSProperties
            }
          >
            <p className="flex items-center gap-2 text-[13px] font-semibold text-ink">
              <Layers size={14} className="text-accent" /> {t('styleDetail.palette')}
            </p>
            <div className="mt-3 space-y-2">
              {(
                [
                  { label: t('styleDetail.colorPrimary'), color: shown.colorPalette.primary, tones: [shown.colorPalette.primary] },
                  { label: t('styleDetail.colorSecondary'), color: shown.colorPalette.secondary, tones: [shown.colorPalette.secondary] },
                  { label: t('styleDetail.colorBackground'), color: shown.colorPalette.background, tones: [shown.colorPalette.background] },
                  { label: t('styleDetail.colorSurface'), color: shown.colorPalette.surface, tones: [shown.colorPalette.surface] },
                  { label: t('styleDetail.colorText'), color: shown.colorPalette.text, tones: [shown.colorPalette.text] },
                  ...semanticKeys.map((key) => ({
                    label: semanticLabels[key],
                    color: semantics[key].base,
                    tones: [semantics[key].base, semantics[key].hover, semantics[key].soft],
                  })),
                ] as { label: string; color: string; tones: string[] }[]
              ).map((item) => (
                <div key={item.label} className="flex items-center gap-2.5">
                  <span className="flex w-11 shrink-0 items-center gap-1">
                    {item.tones.map((tone: string, index: number) => (
                      <span
                        key={tone + index}
                        title={tone}
                        className="h-3.5 w-3 rounded-[3px] border border-black/10"
                        style={{ background: tone }}
                      />
                    ))}
                  </span>
                  <span className="flex-1 text-[11.5px] text-muted">{item.label}</span>
                  <code className="truncate font-mono text-[10.5px] text-faint">{item.color}</code>
                </div>
              ))}
            </div>
            <p className="mt-2.5 text-[10px] leading-4 text-faint">{t('styleDetail.semanticDerived')}</p>
          </section>

          <section className="rounded-2xl border border-line bg-surface p-5">
            <p className="flex items-center gap-2 text-[13px] font-semibold text-ink">
              <Type size={14} className="text-accent" /> {t('styleDetail.fontHint')}
            </p>
            <p className="mt-3 text-[12.5px] leading-6 text-muted">{style.fontHint}</p>
            {style.fontPairing && (
              <>
                <p className="label-xs mt-4">{t('styleDetail.fontPairing')}</p>
                <div className="mt-2 grid gap-1.5">
                  {[
                    [t('styleDetail.fontPairingHead'), style.fontPairing.head],
                    [t('styleDetail.fontPairingBody'), style.fontPairing.body],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between gap-2 rounded-lg bg-canvas px-2.5 py-1.5">
                      <span className="text-[10.5px] text-faint">{label}</span>
                      <code className="truncate font-mono text-[10.5px] text-ink">{value}</code>
                    </div>
                  ))}
                </div>
              </>
            )}
            <p className="label-xs mt-4">{t('styleDetail.representatives')}</p>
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
              <Check size={14} className="text-accent" /> {t('styleDetail.bestFor')}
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
              <TriangleAlert size={14} className="text-accent" /> {t('styleDetail.boundaries')}
            </p>
            <p className="mt-3 text-[12.5px] leading-6 text-muted">{style.avoid}</p>
            <ul className="mt-3 space-y-1.5 border-t border-line pt-3">
              {style.antiPatterns.map((item) => (
                <li key={item} className="flex gap-2 text-[11.5px] leading-5 text-faint">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-red-400" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <section className="rounded-2xl border border-line bg-surface p-5">
            <p className="flex items-center gap-2 text-[13px] font-semibold text-ink">
              <ListChecks size={14} className="text-accent" /> {t('styleDetail.checklist')}
            </p>
            <p className="mt-1 text-[11px] text-faint">{t('styleDetail.checklistNote')}</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {style.checklist.map((item) => (
                <li key={item} className="flex items-start gap-2 rounded-lg bg-canvas px-2.5 py-2 text-[11.5px] leading-5 text-muted">
                  <Check size={12} className="mt-1 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-line bg-surface p-5">
            <p className="flex items-center gap-2 text-[13px] font-semibold text-ink">
              <Gauge size={14} className="text-accent" /> {t('styleDetail.a11yRisk')}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <span
                className={`rounded-md border px-2 py-1 text-[11px] font-medium ${
                  style.a11yRisk === 'low'
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600'
                    : style.a11yRisk === 'conditional'
                      ? 'border-amber-500/30 bg-amber-500/10 text-amber-600'
                      : 'border-red-500/30 bg-red-500/10 text-red-600'
                }`}
              >
                {labels.risk[style.a11yRisk]}
              </span>
              <span className="rounded-md border border-line bg-canvas px-2 py-1 text-[11px] text-muted">
                {labels.cost[style.cost]}
              </span>
            </div>
            <p className="label-xs mt-4">{t('styleDetail.requires')}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {style.requires.map((item) => (
                <span key={item} className="chip">
                  {labels.requirement[item]}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* 同源代码导出 */}
        <section id="code-export" className="mt-10 scroll-mt-24" aria-labelledby="code-export-title">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="label-xs">Token-based code export</p>
              <h2 id="code-export-title" className="section-title mt-2">
                {t('styleDetail.exportTitle', { name: pickName(lang, style) })}
              </h2>
            </div>
            <p className="max-w-xl text-[11.5px] leading-5 text-faint">{t('styleDetail.exportDesc')}</p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2" aria-label={t('styleDetail.formatLabel')}>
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
                {lang === 'en' ? format.labelEn : format.label}
              </button>
            ))}
          </div>

          <div className="mt-3 overflow-hidden rounded-2xl border border-line bg-[#0f1117]">
            <div className="flex flex-wrap items-center gap-2 border-b border-white/10 px-3 py-2.5">
              <Code2 size={14} className="text-white/50" />
              <code className="min-w-0 flex-1 truncate font-mono text-[11px] text-white/60">{filename}</code>
              <CopyButton text={code} label={t('styleDetail.copyCode')} className="border-white/15 bg-white/5 text-white/75 hover:text-white" />
              <button type="button" onClick={downloadCode} className="btn-ghost min-h-11 sm:min-h-0">
                <Download size={13} /> {t('styleDetail.download')}
              </button>
            </div>
            <pre tabIndex={0} aria-label={lang === 'en' ? activeFormat.labelEn : activeFormat.label} className="max-h-[380px] min-h-[240px] overflow-auto p-4 font-mono text-[11.5px] leading-6 text-[#d7dae2]">
              <code>{code}</code>
            </pre>
          </div>
          <p className="mt-2 min-h-5 text-[11px] text-faint" aria-live="polite">
            {downloadNotice || t('styleDetail.exportNote')}
          </p>
        </section>

        {/* 组件列表 */}
        <div className="mt-10 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="label-xs">Components in this style</p>
            <h2 className="section-title mt-2">{t('styleDetail.allComponents', { name: pickName(lang, style) })}</h2>
          </div>
          <p className="text-[11.5px] text-faint">
            {t('styleDetail.componentCount', { total: components.length, visible: Math.min(visible, components.length) })}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {components.slice(0, visible).map((component) => (
            <ComponentCard
              key={component.id}
              component={component}
              styleId={style.id}
              paletteId={paletteId}
              variant="compact"
            />
          ))}
        </div>

        {visible < components.length && (
          <div className="mt-8 text-center">
            <button onClick={() => setVisible((v) => v + VISIBLE_STEP)} className="btn-ghost">
              {t('styleDetail.loadMore')}
            </button>
          </div>
        )}

        <div className="mt-10">
          <Link to="/styles" className="inline-flex items-center gap-1.5 text-[12px] text-muted hover:text-accent">
            <ArrowLeft size={13} /> {t('styleDetail.backToStyles')}
          </Link>
        </div>
      </div>
    </div>
  )
}
