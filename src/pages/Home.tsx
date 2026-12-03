import { Link } from 'react-router-dom'
import { ArrowRight, Copy, Download, Layers, Palette, Shuffle, Sparkles, Wand2 } from 'lucide-react'
import { SearchBox } from '@/components/layout/SearchBox'
import { ComponentCard } from '@/components/ui/ComponentCard'
import { CountUp } from '@/components/ui/CountUp'
import { Reveal } from '@/components/ui/Reveal'
import { ComponentPreview, VariantPreview } from '@/components/preview'
import { InteractionDemo } from '@/components/preview/InteractionDemo'
import { components } from '@/data/components'
import { designStyles } from '@/data/styles'
import { designVariants } from '@/data/variants'
import { interactions } from '@/data/interactions'
import { categories } from '@/data/categories'
import { useI18n } from '@/i18n'
import { labelsFor, pickName } from '@/i18n/labels'
import { SHOW_FAVORITES } from '@/lib/uiFlags'

const featured = ['button', 'input', 'table', 'modal', 'card', 'menu', 'datepicker', 'badge']
const hotKeywords = [
  { key: 0, to: '/components?q=%E6%97%A5%E6%9C%9F%E9%80%89%E6%8B%A9%E5%99%A8' },
  { key: 1, to: '/styles/glass' },
  { key: 2, to: '/components?q=Table' },
  { key: 3, to: '/states' },
  { key: 4, to: '/components?q=Switch' },
  { key: 5, to: '/patterns' },
]

export function HomePage() {
  const { t, list, lang } = useI18n()
  const labels = labelsFor(lang)
  const hotLabels = list('home.hotItems')
  const wizardSteps = list('home.wizard.steps')
  const previewLines = list('home.wizard.previewLines')
  const featuredComponents = featured
    .map((id) => components.find((c) => c.id === id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c))

  return (
    <div>
      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden border-b border-line">
        <div
          className="pointer-events-none absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full opacity-40 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgb(var(--c-accent) / .5), transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute -right-24 top-10 h-[360px] w-[360px] rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #22d3ee, transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(rgb(var(--c-ink)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--c-ink)) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div className="shell relative py-16 lg:py-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 text-[11px] font-medium text-muted backdrop-blur">
              <Sparkles size={12} className="text-accent" />
              {components.length} {t('home.badge')} · {designStyles.length} {t('home.stylesCount')} · {t('home.coverage')}
            </span>
            <h1 className="mt-6 text-[34px] font-semibold leading-[1.15] tracking-tight text-ink sm:text-5xl lg:text-[56px]">
              {t('home.titleTop')}
              <br />
              {t('home.titleBottomPre')}
              <span className="text-accent">{t('home.titleBottomAccent')}</span>。
            </h1>
            <p className="mt-5 max-w-xl text-[14px] leading-7 text-muted sm:text-[15px]">
              {t('home.desc', {
                components: components.length,
                styles: designStyles.length,
                variants: designVariants.length,
                interactions: interactions.length,
              })}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link to="/wizard" className="btn-primary !px-5 !py-3 !text-[13px]">
                <Wand2 size={15} /> {t('home.ctaWizard')}
              </Link>
              <Link to="/components" className="btn-ghost">
                {t('home.ctaBrowse')} <ArrowRight size={14} />
              </Link>
              <a
                href={`${import.meta.env.BASE_URL}downloads/ui-muse-design-skill.zip`}
                download="ui-muse-design-skill.zip"
                className="btn-ghost"
              >
                <Download size={14} /> {t('home.ctaDownloadSkill')}
              </a>
            </div>
            <p className="mt-3 text-[11.5px] text-faint">{t('home.skillHint')}</p>

            <div className="mt-5 hidden max-w-xl sm:block">
              <SearchBox className="[&>div]:h-12 [&>div]:rounded-2xl [&>div]:px-4 [&_input]:text-[14px]" />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-[11px] text-faint">{t('home.hot')}</span>
              {hotKeywords.map((keyword) => (
                <Link
                  key={keyword.to}
                  to={keyword.to}
                  className="rounded-full border border-line bg-surface px-2.5 py-1 text-[11px] text-muted transition hover:border-accent/40 hover:text-accent"
                >
                  {hotLabels[keyword.key] ?? keyword.to}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:max-w-4xl lg:grid-cols-5">
            {[
              { value: components.length, label: t('home.stats.components') },
              { value: designStyles.length, label: t('home.stats.styles') },
              { value: designVariants.length, label: t('home.stats.variants') },
              { value: interactions.length, label: t('home.stats.interactions') },
              { value: 6, label: t('home.stats.naming') },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-line bg-surface/70 px-3.5 py-3 backdrop-blur">
                <div className="font-mono text-xl font-semibold text-ink">
                  <CountUp to={stat.value} />
                </div>
                <div className="mt-0.5 text-[11px] text-faint">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- 定调向导（主入口） ---------------- */}
      <section className="relative overflow-hidden border-b border-line bg-surface/60">
        <div
          className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgb(var(--c-accent) / .55), transparent 70%)' }}
        />
        <div className="shell relative py-14">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,340px)] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent-soft px-3 py-1 text-[11px] font-medium text-accent">
                <Wand2 size={12} /> {t('home.wizard.label')}
              </span>
              <h2 className="mt-3.5 max-w-2xl text-[26px] font-semibold leading-tight tracking-tight text-ink sm:text-[34px]">
                {t('home.wizard.title')}
              </h2>
              <p className="mt-3 max-w-xl text-[13.5px] leading-7 text-muted">{t('home.wizard.desc')}</p>

              <ol className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2">
                {wizardSteps.map((step, index) => (
                  <li key={step} className="flex items-center gap-1.5">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent-soft font-mono text-[10px] font-semibold text-accent">
                      {index + 1}
                    </span>
                    <span className="text-[12px] text-ink">{step}</span>
                    {index < wizardSteps.length - 1 && <ArrowRight size={11} className="text-faint" />}
                  </li>
                ))}
              </ol>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link to="/wizard" className="btn-primary !px-6 !py-3 !text-[13.5px]">
                  {t('home.wizard.cta')} <ArrowRight size={15} />
                </Link>
                <span className="text-[11.5px] text-faint">{t('home.wizard.note')}</span>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-canvas p-4 shadow-lift">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                  {t('home.wizard.previewLabel')}
                </span>
                <span className="text-[10px] text-faint">{t('home.wizard.previewMeta')}</span>
              </div>
              <pre className="mt-2.5 overflow-x-auto whitespace-pre font-mono text-[10.5px] leading-5 text-muted">
                {previewLines.join('\n')}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 端分流 ---------------- */}
      <section className="py-12">
        <Reveal className="shell">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            {
              id: 'web',
              title: t('home.platform.webTitle'),
              desc: t('home.platform.webDesc'),
              samples: ['Table', 'Select', 'Pagination'],
              href: '/components?platform=web',
              count: components.filter((c) => c.platforms.includes('web')).length,
            },
            {
              id: 'app',
              title: t('home.platform.appTitle'),
              desc: t('home.platform.appDesc'),
              samples: ['BottomTabBar', 'ActionSheet', 'SwipeCell'],
              href: '/components?platform=ios,android',
              count: components.filter((c) => c.platforms.includes('ios') || c.platforms.includes('android')).length,
            },
          ].map((item) => (
            <Link
              key={item.id}
              to={item.href}
              className="group relative overflow-hidden rounded-2xl border border-line bg-surface p-6 transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lift"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">{item.id} platform</span>
              <div className="mt-1.5 flex items-end gap-2">
                <h2 className="text-[20px] font-semibold tracking-tight text-ink">{item.title}</h2>
                <span className="pb-0.5 text-[11px] text-faint">
                  {item.count} {t('home.platform.count')}
                </span>
              </div>
              <p className="mt-2 max-w-sm text-[12.5px] leading-6 text-muted">{item.desc}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.samples.map((sample) => (
                  <span key={sample} className="chip font-mono">
                    {sample}
                  </span>
                ))}
              </div>
              <span className="absolute right-5 top-5 text-faint transition group-hover:translate-x-0.5 group-hover:text-accent">
                <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </div>
        </Reveal>
      </section>

      {/* ---------------- 风格速览 ---------------- */}
      <section className="py-16">
        <Reveal className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label-xs">{t('home.styles.label')}</p>
            <h2 className="section-title mt-2">{t('home.styles.title', { n: designStyles.length })}</h2>
            <p className="mt-1.5 max-w-xl text-[13px] text-muted">{t('home.styles.desc')}</p>
          </div>
          <Link to="/styles" className="btn-ghost">
            {t('home.styles.cta')} <ArrowRight size={14} />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {designStyles.map((style) => (
            <Link
              key={style.id}
              to={`/styles/${style.id}`}
              className="group overflow-hidden rounded-2xl border border-line bg-surface transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lift"
            >
              <div className="relative h-[132px] overflow-hidden border-b border-line">
                <ComponentPreview id="button" styleId={style.id} scale={0.92} />
              </div>
              <div className="p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-semibold text-ink">{pickName(lang, style)}</span>
                  {lang === 'zh' && <span className="text-[10px] text-faint">{style.nameEn}</span>}
                </div>
                <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-5 text-muted">{style.tagline}</p>
                <div className="mt-3 flex items-center gap-1">
                  {[style.colorPalette.primary, style.colorPalette.secondary, style.colorPalette.background].map(
                    (color) => (
                      <span
                        key={color}
                        className="h-3 w-3 rounded-full border border-black/10"
                        style={{ background: color }}
                      />
                    ),
                  )}
                  <span className="ml-auto text-[10px] text-faint transition group-hover:text-accent">
                    {t('home.styles.enter')} →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        </Reveal>
      </section>

      {/* ---------------- 形态变体 ---------------- */}
      <section className="border-y border-line bg-surface/40 py-16">
        <Reveal className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label-xs">{t('home.variants.label')}</p>
              <h2 className="section-title mt-2">{t('home.variants.title')}</h2>
              <p className="mt-1.5 max-w-xl text-[13px] text-muted">{t('home.variants.desc')}</p>
            </div>
            <Link to="/variants" className="btn-ghost">
              {t('home.variants.cta')} <ArrowRight size={14} />
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {['tabbar-capsule', 'sheet-detents', 'card-media-overlay'].map((variantId) => {
              const variant = designVariants.find((v) => v.id === variantId)
              if (!variant) return null
              return (
                <Link
                  key={variant.id}
                  to={`/variants?variant=${variant.id}`}
                  className="group overflow-hidden rounded-2xl border border-line bg-surface transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lift"
                >
                  <div className="relative h-[196px] overflow-hidden border-b border-line">
                    <VariantPreview id={variant.id} styleId="business" scale={0.92} />
                    {variant.animated && (
                      <span className="absolute right-2 top-2 rounded bg-accent/90 px-1.5 py-0.5 text-[9.5px] font-semibold text-white">
                        {t('home.variants.animated')}
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13.5px] font-semibold text-ink">{pickName(lang, variant)}</span>
                      {lang === 'zh' && (
                        <span className="font-mono text-[10px] text-faint">{variant.nameEn}</span>
                      )}
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-5 text-muted">{variant.summary}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </Reveal>
      </section>

      {/* ---------------- 交互模式 ---------------- */}
      <section className="py-16">
        <Reveal className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label-xs">{t('home.interactions.label')}</p>
            <h2 className="section-title mt-2">{t('home.interactions.title')}</h2>
            <p className="mt-1.5 max-w-xl text-[13px] text-muted">{t('home.interactions.desc')}</p>
          </div>
          <Link to="/interactions" className="btn-ghost">
            {t('home.interactions.cta')} <ArrowRight size={14} />
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {['scroll-away-nav', 'pull-to-refresh', 'swipe-to-action'].map((id) => {
            const item = interactions.find((i) => i.id === id)
            if (!item) return null
            return (
              <article
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-line bg-surface transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lift"
              >
                <div className="relative h-[190px] overflow-hidden border-b border-line">
                  <InteractionDemo id={item.id} styleId="business" scale={0.9} />
                  <span className="absolute left-2 top-2 rounded bg-canvas/75 px-1.5 py-0.5 text-[9.5px] text-ink/70 backdrop-blur-sm">
                    {labels.interactionCategory[item.category] ?? item.category}
                  </span>
                </div>
                <Link to={`/interactions?interaction=${item.id}`} className="block p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13.5px] font-semibold text-ink">{pickName(lang, item)}</span>
                    {lang === 'zh' && <span className="font-mono text-[10px] text-faint">{item.nameEn}</span>}
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-5 text-muted">{item.trigger}</p>
                </Link>
              </article>
            )
          })}
        </div>
        </Reveal>
      </section>

      {/* ---------------- 精选组件 ---------------- */}
      <section className="border-y border-line bg-surface/40 py-16">
        <Reveal className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label-xs">{t('home.featured.label')}</p>
              <h2 className="section-title mt-2">{t('home.featured.title')}</h2>
              <p className="mt-1.5 max-w-xl text-[13px] text-muted">{t('home.featured.desc')}</p>
            </div>
            <Link to="/components" className="btn-ghost">
              {t('home.featured.cta')} <ArrowRight size={14} />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredComponents.map((component, index) => (
              <ComponentCard key={component.id} component={component} styleId={designStyles[index % designStyles.length].id} />
            ))}
          </div>
        </Reveal>
      </section>

      {/* ---------------- 分类索引 ---------------- */}
      <section className="py-16">
        <Reveal className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label-xs">{t('home.categories.label')}</p>
            <h2 className="section-title mt-2">{t('home.categories.title')}</h2>
            <p className="mt-1.5 max-w-xl text-[13px] text-muted">{t('home.categories.desc')}</p>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => {
            const count = components.filter((c) => c.category === category.id).length
            return (
              <Link
                key={category.id}
                to={`/components?category=${category.id}`}
                className="group flex flex-col rounded-2xl border border-line bg-surface p-4 transition hover:border-accent/40 hover:shadow-lift"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-mono text-[10px] text-faint">
                      0{index + 1} / {category.nameEn}
                    </span>
                    <h3 className="mt-1 text-[15px] font-semibold text-ink">{pickName(lang, category)}</h3>
                  </div>
                  <span className="chip">{count}</span>
                </div>
                <p className="mt-2 text-[12px] leading-5 text-muted">{category.description}</p>
                <p className="mt-3 truncate text-[11px] text-faint">
                  {category.children.map((child) => (lang === 'en' ? child.nameEn : child.name)).join(' · ')}
                </p>
              </Link>
            )
          })}
        </div>
        </Reveal>
      </section>

      {/* ---------------- 新增内容维度 ---------------- */}
      <section className="py-16">
        <Reveal className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label-xs">{t('home.beyond.label')}</p>
            <h2 className="section-title mt-2">{t('home.beyond.title')}</h2>
            <p className="mt-1.5 max-w-xl text-[13px] text-muted">{t('home.beyond.desc')}</p>
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            { to: '/states', title: t('home.beyond.statesTitle'), desc: t('home.beyond.statesDesc'), icon: Layers },
            { to: '/patterns', title: t('home.beyond.patternsTitle'), desc: t('home.beyond.patternsDesc'), icon: Sparkles },
            { to: '/guidelines', title: t('home.beyond.guidelinesTitle'), desc: t('home.beyond.guidelinesDesc'), icon: Palette },
          ].map((item) => (
            <Link key={item.to} to={item.to} className="rounded-2xl border border-line bg-surface p-5 transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lift">
              <item.icon size={17} className="text-accent" />
              <h3 className="mt-3 text-[14px] font-semibold text-ink">{item.title}</h3>
              <p className="mt-1.5 text-[12px] leading-6 text-muted">{item.desc}</p>
            </Link>
          ))}
        </div>
        </Reveal>
      </section>

      {/* ---------------- 能力说明 ---------------- */}
      <section className="border-t border-line bg-surface/40 py-16">
        <Reveal className={`shell grid gap-4 ${SHOW_FAVORITES ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
          {[
            {
              icon: Copy,
              title: t('home.capabilities.namingTitle'),
              desc: t('home.capabilities.namingDesc'),
            },
            {
              icon: Palette,
              title: t('home.capabilities.stylesTitle'),
              desc: t('home.capabilities.stylesDesc', { n: designStyles.length }),
            },
            ...(SHOW_FAVORITES
              ? [
                  {
                    icon: Layers,
                    title: t('home.capabilities.favTitle'),
                    desc: t('home.capabilities.favDesc'),
                  },
                ]
              : []),
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-line bg-surface p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <item.icon size={16} />
              </span>
              <h3 className="mt-3 text-[14px] font-semibold text-ink">{item.title}</h3>
              <p className="mt-1.5 text-[12.5px] leading-6 text-muted">{item.desc}</p>
            </div>
          ))}
        </Reveal>
        {SHOW_FAVORITES && (
          <div className="shell mt-4">
            <Link
              to="/favorites"
              className="flex items-center justify-between rounded-2xl border border-line bg-surface px-5 py-4 transition hover:border-accent/40"
            >
              <span className="flex items-center gap-2 text-[13px] text-muted">
                <Shuffle size={14} className="text-accent" />
                {t('home.capabilities.random')}
              </span>
              <ArrowRight size={14} className="text-faint" />
            </Link>
          </div>
        )}
      </section>
    </div>
  )
}
