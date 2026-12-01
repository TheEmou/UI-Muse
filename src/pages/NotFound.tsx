import { Link } from 'react-router-dom'
import { useI18n } from '@/i18n'

export function NotFoundPage() {
  const { t } = useI18n()
  const links = [
    { to: '/', label: t('notFound.explore') },
    { to: '/components', label: t('notFound.components') },
    { to: '/styles', label: t('notFound.styles') },
    { to: '/naming', label: t('notFound.naming') },
  ]

  return (
    <div className="shell flex flex-col items-center py-24 text-center">
      <span className="font-mono text-[64px] font-bold leading-none tracking-tight text-accent">404</span>
      <h1 className="mt-4 text-2xl font-semibold text-ink">{t('notFound.title')}</h1>
      <p className="mt-2 max-w-md text-[13px] leading-6 text-muted">{t('notFound.desc')}</p>
      <div className="mt-7 flex flex-wrap justify-center gap-2">
        {links.map((link, index) => (
          <Link key={link.to} to={link.to} className={index === 0 ? 'btn-primary' : 'btn-ghost'}>
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  )
}
