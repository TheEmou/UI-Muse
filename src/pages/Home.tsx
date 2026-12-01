import { Link } from 'react-router-dom'
import { ArrowRight, Copy, Layers, Palette, Shuffle, Sparkles } from 'lucide-react'
import { SearchBox } from '@/components/layout/SearchBox'
import { ComponentCard } from '@/components/ui/ComponentCard'
import { ComponentPreview, VariantPreview } from '@/components/preview'
import { InteractionDemo } from '@/components/preview/InteractionDemo'
import { components } from '@/data/components'
import { designStyles } from '@/data/styles'
import { designVariants } from '@/data/variants'
import { interactions, interactionCategoryLabels } from '@/data/interactions'
import { categories } from '@/data/categories'

const featured = ['button', 'input', 'table', 'modal', 'card', 'menu', 'datepicker', 'badge']
const hotKeywords = [
  { label: '日期选择器', to: '/components?q=%E6%97%A5%E6%9C%9F%E9%80%89%E6%8B%A9%E5%99%A8' },
  { label: '玻璃拟态', to: '/styles/glass' },
  { label: '表格', to: '/components?q=Table' },
  { label: '状态矩阵', to: '/states' },
  { label: 'Switch', to: '/components?q=Switch' },
  { label: '页面范式', to: '/patterns' },
]

export function HomePage() {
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
              {components.length} 个组件 · {designStyles.length} 种设计风格 · 覆盖 Web / iOS / Android
            </span>
            <h1 className="mt-6 text-[34px] font-semibold leading-[1.15] tracking-tight text-ink sm:text-5xl lg:text-[56px]">
              用一个统一的名字，
              <br />
              说清<span className="text-accent">同一件事</span>。
            </h1>
            <p className="mt-5 max-w-xl text-[14px] leading-7 text-muted sm:text-[15px]">
              UI Muse 是面向前端开发者与设计师的组件可视化参考站。收录 {categories.length} 大类通用组件、{designStyles.length} 种设计风格的视觉变体，
              并整理 Ant Design、TDesign、Element Plus、Material 等体系的命名差异。
            </p>

            <div className="mt-7 hidden max-w-xl sm:block">
              <SearchBox className="[&>div]:h-12 [&>div]:rounded-2xl [&>div]:px-4 [&_input]:text-[14px]" />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-[11px] text-faint">热门：</span>
              {hotKeywords.map((keyword) => (
                <Link
                  key={keyword.label}
                  to={keyword.to}
                  className="rounded-full border border-line bg-surface px-2.5 py-1 text-[11px] text-muted transition hover:border-accent/40 hover:text-accent"
                >
                  {keyword.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:max-w-3xl">
            {[
              { value: `${components.length}`, label: '标准化组件' },
              { value: `${designStyles.length}`, label: '设计风格' },
              { value: `${designVariants.length}`, label: '形态变体' },
              { value: `${interactions.length}`, label: '交互模式' },
              { value: '6', label: '命名对照体系' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-line bg-surface/70 px-3.5 py-3 backdrop-blur">
                <div className="font-mono text-xl font-semibold text-ink">{stat.value}</div>
                <div className="mt-0.5 text-[11px] text-faint">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- 端分流 ---------------- */}
      <section className="shell py-12">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            {
              id: 'web',
              title: 'Web 端',
              desc: '桌面信息密度优先：表格、栅格、分页器与悬停态是主战场。',
              samples: ['Table', 'Select', 'Pagination'],
              href: '/components?platform=web',
              count: components.filter((c) => c.platforms.includes('web')).length,
            },
            {
              id: 'app',
              title: 'App 端',
              desc: '原生手势与安全区：底部标签栏、操作面板、滑动单元格才成立。',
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
                <span className="pb-0.5 text-[11px] text-faint">{item.count} 个组件</span>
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
      </section>

      {/* ---------------- 风格速览 ---------------- */}
      <section className="shell py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label-xs">Design Styles</p>
            <h2 className="section-title mt-2">同一组件，{designStyles.length} 种气质</h2>
            <p className="mt-1.5 max-w-xl text-[13px] text-muted">
              以 Button 为例，看看不同设计语言如何重新定义圆角、边框、投影与字重。
            </p>
          </div>
          <Link to="/styles" className="btn-ghost">
            查看风格专题 <ArrowRight size={14} />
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
                  <span className="text-[13px] font-semibold text-ink">{style.name}</span>
                  <span className="text-[10px] text-faint">{style.nameEn}</span>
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
                  <span className="ml-auto text-[10px] text-faint transition group-hover:text-accent">进入 →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------------- 形态变体 ---------------- */}
      <section className="border-y border-line bg-surface/40 py-16">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label-xs">Shape Variants</p>
              <h2 className="section-title mt-2">不是换配色，是换做法</h2>
              <p className="mt-1.5 max-w-xl text-[13px] text-muted">
                同一个底部标签栏，可以贴边、可以悬浮成胶囊、还可以在你下滑时自动收起——这些才是产品之间的真正差异。
              </p>
            </div>
            <Link to="/variants" className="btn-ghost">
              进入变体库 <ArrowRight size={14} />
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {['tabbar-auto-hide', 'sheet-detents', 'card-expandable'].map((variantId) => {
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
                        动效演示
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13.5px] font-semibold text-ink">{variant.name}</span>
                      <span className="font-mono text-[10px] text-faint">{variant.nameEn}</span>
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-5 text-muted">{variant.summary}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ---------------- 交互模式 ---------------- */}
      <section className="shell py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label-xs">Interaction Patterns</p>
            <h2 className="section-title mt-2">用案例代替描述</h2>
            <p className="mt-1.5 max-w-xl text-[13px] text-muted">
              「滑动时收起 Tabs、回翻时出现」这种事情，说一百遍不如看一遍。每种交互都有名字、触发条件与毫秒参数。
            </p>
          </div>
          <Link to="/interactions" className="btn-ghost">
            进入交互库 <ArrowRight size={14} />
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
                    {interactionCategoryLabels[item.category]}
                  </span>
                </div>
                <Link to={`/interactions?interaction=${item.id}`} className="block p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13.5px] font-semibold text-ink">{item.name}</span>
                    <span className="font-mono text-[10px] text-faint">{item.nameEn}</span>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-5 text-muted">{item.trigger}</p>
                </Link>
              </article>
            )
          })}
        </div>
      </section>

      {/* ---------------- 精选组件 ---------------- */}
      <section className="border-y border-line bg-surface/40 py-16">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label-xs">Featured</p>
              <h2 className="section-title mt-2">常用组件速览</h2>
              <p className="mt-1.5 max-w-xl text-[13px] text-muted">
                每个组件都标注标准英文名（PascalCase）、中文名与常用别名，可直接复制使用。
              </p>
            </div>
            <Link to="/components" className="btn-ghost">
              浏览全部组件 <ArrowRight size={14} />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredComponents.map((component, index) => (
              <ComponentCard key={component.id} component={component} styleId={designStyles[index % designStyles.length].id} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- 分类索引 ---------------- */}
      <section className="shell py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label-xs">Categories</p>
            <h2 className="section-title mt-2">按分类体系查找</h2>
            <p className="mt-1.5 max-w-xl text-[13px] text-muted">
              参考 Ant Design 的分类逻辑，并补充移动端专属内容：从原子组件到完整业务页面。
            </p>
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
                    <h3 className="mt-1 text-[15px] font-semibold text-ink">{category.name}</h3>
                  </div>
                  <span className="chip">{count}</span>
                </div>
                <p className="mt-2 text-[12px] leading-5 text-muted">{category.description}</p>
                <p className="mt-3 truncate text-[11px] text-faint">
                  {category.children.map((child) => child.name).join(' · ')}
                </p>
              </Link>
            )
          })}
        </div>
      </section>

      {/* ---------------- 新增内容维度 ---------------- */}
      <section className="shell py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label-xs">Beyond Components</p>
            <h2 className="section-title mt-2">从组件参考，走向实现决策</h2>
            <p className="mt-1.5 max-w-xl text-[13px] text-muted">
              状态、页面组合与无障碍边界，决定一套组件库能不能真正落地。
            </p>
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            { to: '/states', title: '组件状态矩阵', desc: '默认、悬停、聚焦、加载、错误、空状态等 9 种状态与反馈要求。', icon: Layers },
            { to: '/patterns', title: '页面范式', desc: '登录、列表、详情、设置、审批等可组合的页面骨架与组件清单。', icon: Sparkles },
            { to: '/guidelines', title: '避坑与无障碍', desc: '命名、触摸、键盘、动效与平台边界，提前排除常见实现问题。', icon: Palette },
          ].map((item) => (
            <Link key={item.to} to={item.to} className="rounded-2xl border border-line bg-surface p-5 transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lift">
              <item.icon size={17} className="text-accent" />
              <h3 className="mt-3 text-[14px] font-semibold text-ink">{item.title}</h3>
              <p className="mt-1.5 text-[12px] leading-6 text-muted">{item.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------------- 定调向导 ---------------- */}
      <section className="shell py-16">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-7 sm:p-10">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-40 blur-3xl"
            style={{ background: 'radial-gradient(circle, rgb(var(--c-accent) / .6), transparent 70%)' }}
          />
          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="label-xs">Style Wizard</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-[28px]">
                四步定调，直接拿到可粘贴的提示词
              </h2>
              <p className="mt-2.5 text-[13px] leading-6 text-muted">
                选页面 → 定风格 → 配组件 → 拿提示词。页面可多选，每个页面挑组件，再逐个组件定变体与交互，最后生成一段可追加到任意 vibe coding 提示词的「设计规格补充」。
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {['1. 选页面', '2. 定风格', '3. 配组件', '4. 拿提示词'].map((step) => (
                  <span key={step} className="chip">
                    {step}
                  </span>
                ))}
              </div>
            </div>
            <Link to="/wizard" className="btn-primary shrink-0 !px-5 !py-2.5">
              开始定调 <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- 能力说明 ---------------- */}
      <section className="border-t border-line bg-surface/40 py-16">
        <div className="shell grid gap-4 md:grid-cols-3">
          {[
            {
              icon: Copy,
              title: '命名一次对齐',
              desc: '标准 PascalCase 英文名 + 中文名 + 别名，一键复制，避免「弹窗还是对话框」的沟通成本。',
            },
            {
              icon: Palette,
              title: '多风格并排对比',
              desc: `同一组件在 ${designStyles.length} 种设计语言下的渲染示意，快速判断哪种气质更贴合产品。`,
            },
            {
              icon: Layers,
              title: '收藏与导出',
              desc: '把常用组件收藏到本地，一键导出 Markdown / JSON 命名清单，直接进需求文档。',
            },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-line bg-surface p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <item.icon size={16} />
              </span>
              <h3 className="mt-3 text-[14px] font-semibold text-ink">{item.title}</h3>
              <p className="mt-1.5 text-[12.5px] leading-6 text-muted">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="shell mt-4">
          <Link
            to="/favorites"
            className="flex items-center justify-between rounded-2xl border border-line bg-surface px-5 py-4 transition hover:border-accent/40"
          >
            <span className="flex items-center gap-2 text-[13px] text-muted">
              <Shuffle size={14} className="text-accent" />
              不知道看什么？去收藏页试试「随机灵感」，一次翻出 6 个组件。
            </span>
            <ArrowRight size={14} className="text-faint" />
          </Link>
        </div>
      </section>
    </div>
  )
}
