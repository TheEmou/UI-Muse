import { Link } from 'react-router-dom'

export function NotFoundPage() {
  const links = [
    { to: '/', label: '返回探索页' },
    { to: '/components', label: '组件库' },
    { to: '/styles', label: '风格专题' },
    { to: '/naming', label: '命名对照' },
  ]

  return (
    <div className="shell flex flex-col items-center py-24 text-center">
      <span className="font-mono text-[64px] font-bold leading-none tracking-tight text-accent">404</span>
      <h1 className="mt-4 text-2xl font-semibold text-ink">页面走丢了</h1>
      <p className="mt-2 max-w-md text-[13px] leading-6 text-muted">
        这个地址不属于 UI Muse 的组件分类体系。检查一下链接，或从下面重新出发。
      </p>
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
