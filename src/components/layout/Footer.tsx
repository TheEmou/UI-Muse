import { Link } from 'react-router-dom'
import { ArrowUpRight, Github } from 'lucide-react'
import { components } from '@/data/components'
import { designStyles } from '@/data/styles'
import { categories } from '@/data/categories'

const referenceSystems = [
  { name: 'Ant Design', href: 'https://ant.design' },
  { name: 'TDesign', href: 'https://tdesign.tencent.com' },
  { name: 'Element Plus', href: 'https://element-plus.org' },
  { name: 'Arco Design', href: 'https://arco.design' },
  { name: 'Material Design 3', href: 'https://m3.material.io' },
  { name: 'Apple HIG', href: 'https://developer.apple.com/design' },
]

export function Footer() {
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
          <p className="mt-3 max-w-xs text-[13px] leading-6 text-muted">
            为前端开发者与设计师准备的组件可视化参考站：用一个统一的名字，说清同一件事。
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-faint">
            <span className="chip">{components.length} 个组件</span>
            <span className="chip">{designStyles.length} 种风格</span>
            <span className="chip">{categories.length} 大分类</span>
          </div>
        </div>

        <div>
          <p className="label-xs">浏览</p>
          <ul className="mt-3 space-y-2 text-[13px] text-muted">
            <li>
              <Link to="/components" className="transition hover:text-accent">
                全部组件
              </Link>
            </li>
            <li>
              <Link to="/variants" className="transition hover:text-accent">
                形态变体库
              </Link>
            </li>
            <li>
              <Link to="/interactions" className="transition hover:text-accent">
                交互模式库
              </Link>
            </li>
            <li>
              <Link to="/styles" className="transition hover:text-accent">
                风格专题
              </Link>
            </li>
            <li>
              <Link to="/states" className="transition hover:text-accent">
                组件状态矩阵
              </Link>
            </li>
            <li>
              <Link to="/patterns" className="transition hover:text-accent">
                页面范式
              </Link>
            </li>
            <li>
              <Link to="/guidelines" className="transition hover:text-accent">
                避坑与无障碍
              </Link>
            </li>
            <li>
              <Link to="/naming" className="transition hover:text-accent">
                命名对照表
              </Link>
            </li>
            <li>
              <Link to="/wizard" className="transition hover:text-accent">
                定调向导
              </Link>
            </li>
            <li>
              <Link to="/recipe" className="transition hover:text-accent">
                我的配方
              </Link>
            </li>
            <li>
              <Link to="/favorites" className="transition hover:text-accent">
                我的收藏
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="label-xs">参考资料</p>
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
          <p className="label-xs">设计体系</p>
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
          <p>© {new Date().getFullYear()} UI Muse · 组件命名可视化工具书 · 数据为演示用 Mock</p>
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
