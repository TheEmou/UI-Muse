import { Link } from 'react-router-dom'
import { ArrowUpRight, Download, Github } from 'lucide-react'
import { components } from '@/data/components'
import { designStyles } from '@/data/styles'
import { categories } from '@/data/categories'
import { useI18n } from '@/i18n'
import { SHOW_FAVORITES } from '@/lib/uiFlags'

const referenceSystems = [
  { name: 'Ant Design', href: 'https://ant.design' },
  { name: 'TDesign', href: 'https://tdesign.tencent.com' },
  { name: 'Element Plus', href: 'https://element-plus.org' },
  { name: 'Arco Design', href: 'https://arco.design' },
  { name: 'Material Design 3', href: 'https://m3.material.io' },
  { name: 'Apple HIG', href: 'https://developer.apple.com/design' },
]

const browseLinks = [
  { to: '/components', key: 'nav.components' },
  { to: '/variants', key: 'nav.variants' },
  { to: '/interactions', key: 'nav.interactions' },
  { to: '/styles', key: 'nav.styles' },
  { to: '/states', key: 'nav.states' },
  { to: '/patterns', key: 'nav.patterns' },
  { to: '/guidelines', key: 'nav.guidelines' },
  { to: '/naming', key: 'nav.naming' },
  { to: '/wizard', key: 'action.wizard' },
  { to: '/recipe', key: 'action.recipeTitle' },
  ...(SHOW_FAVORITES ? [{ to: '/favorites', key: 'action.favorites' }] : []),
]

export function Footer() {
  const { t } = useI18n()

  return (
    <footer className="mt-20 border-t border-line bg-surface/60">
      <div className="shell grid gap-10 py-12 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent font-mono text-[12px] font-bold text-white">
              UM
            </span>
            <span className="text-sm font-semibold text-ink">UI Muse</span>
          </div>
          <p className="mt-3 max-w-xs text-[13px] leading-6 text-muted">{t('footer.desc')}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-faint">
            <span className="chip">{t('footer.chipComponents', { n: components.length })}</span>
            <span className="chip">{t('footer.chipStyles', { n: designStyles.length })}</span>
            <span className="chip">{t('footer.chipCategories', { n: categories.length })}</span>
          </div>
        </div>

        <div>
          <p className="label-xs">{t('footer.browse')}</p>
          <ul className="mt-3 space-y-2 text-[13px] text-muted">
            {browseLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="transition hover:text-accent">
                  {t(link.key)}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={`${import.meta.env.BASE_URL}downloads/ui-muse-design-skill.zip`}
                download="ui-muse-design-skill.zip"
                className="inline-flex items-center gap-1.5 transition hover:text-accent"
              >
                <Download size={12} /> {t('footer.downloadSkill')}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="label-xs">{t('footer.reference')}</p>
          <ul className="mt-3 space-y-2 text-[13px] text-muted">
            {referenceSystems.slice(0, 4).map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition hover:text-accent"
                >
                  {item.name}
                  <ArrowUpRight size={11} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="label-xs">{t('footer.systems')}</p>
          <ul className="mt-3 space-y-2 text-[13px] text-muted">
            {referenceSystems.slice(4).map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition hover:text-accent"
                >
                  {item.name}
                  <ArrowUpRight size={11} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-col items-start justify-between gap-3 py-5 text-[11px] text-faint sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} UI Muse · {t('footer.note')} · {t('footer.license')}
          </p>
          <div className="flex items-center gap-4">
            <span>React 18 · Vite · Tailwind CSS</span>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition hover:text-accent"
            >
              <Github size={12} /> GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
