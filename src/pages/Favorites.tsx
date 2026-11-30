import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Download, Heart, RefreshCw, Shuffle, Trash2 } from 'lucide-react'
import { components, componentMap } from '@/data/components'
import { designStyles } from '@/data/styles'
import { ComponentCard } from '@/components/ui/ComponentCard'
import { useAppStore } from '@/store/useAppStore'
import { downloadFile, exportAsJson, exportAsMarkdown, shuffle } from '@/lib/utils'

export function FavoritesPage() {
  const favorites = useAppStore((s) => s.favorites)
  const clearFavorites = useAppStore((s) => s.clearFavorites)
  const [randomIds, setRandomIds] = useState<string[]>(() => shuffle(components.map((c) => c.id), 6))

  const favoriteComponents = useMemo(
    () => favorites.map((id) => componentMap[id]).filter((c): c is NonNullable<typeof c> => Boolean(c)),
    [favorites],
  )

  const inspiration = randomIds.map((id) => componentMap[id]).filter(Boolean)

  return (
    <div className="shell py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
        <div>
          <p className="label-xs">My Collection</p>
          <h1 className="mt-2 flex items-center gap-2 text-3xl font-semibold tracking-tight text-ink">
            我的收藏
            <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[12px] font-medium text-accent">
              {favoriteComponents.length}
            </span>
          </h1>
          <p className="mt-2 text-[13px] text-muted">收藏记录保存在本地浏览器，可导出为命名清单直接进文档。</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() =>
              downloadFile(
                'ui-muse-naming.md',
                exportAsMarkdown(favoriteComponents.length ? favoriteComponents : components),
                'text/markdown;charset=utf-8',
              )
            }
            className="btn-ghost"
          >
            <Download size={14} /> 导出 Markdown
          </button>
          <button
            onClick={() =>
              downloadFile(
                'ui-muse-naming.json',
                exportAsJson(favoriteComponents.length ? favoriteComponents : components),
                'application/json;charset=utf-8',
              )
            }
            className="btn-ghost"
          >
            <Download size={14} /> 导出 JSON
          </button>
          {favoriteComponents.length > 0 && (
            <button onClick={clearFavorites} className="btn-ghost text-muted hover:text-red-500">
              <Trash2 size={14} /> 清空
            </button>
          )}
        </div>
      </div>

      {favoriteComponents.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-line px-6 py-16 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent-soft text-accent">
            <Heart size={22} />
          </span>
          <p className="mt-4 text-[15px] font-medium text-ink">还没有收藏任何组件</p>
          <p className="mt-1.5 text-[12.5px] text-muted">
            在组件卡片右上角点击 ♡，就能把常用组件收进这里；导出时会自动使用全量清单。
          </p>
          <Link to="/components" className="btn-primary mt-6">
            去组件库逛逛
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favoriteComponents.map((component, index) => (
            <ComponentCard
              key={component.id}
              component={component}
              styleId={designStyles[index % designStyles.length].id}
              variant="compact"
            />
          ))}
        </div>
      )}

      <section className="mt-14 border-t border-line pt-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="label-xs">Random Inspiration</p>
            <h2 className="section-title mt-2 flex items-center gap-2">
              <Shuffle size={18} className="text-accent" /> 随机灵感
            </h2>
            <p className="mt-1.5 text-[12.5px] text-muted">
              随机抽取 6 个组件并随机分配设计风格，用来打破默认思路。
            </p>
          </div>
          <button
            onClick={() => setRandomIds(shuffle(components.map((c) => c.id), 6))}
            className="btn-ghost"
          >
            <RefreshCw size={14} /> 换一组
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {inspiration.map((component, index) => (
            <ComponentCard
              key={`${component.id}-${index}`}
              component={component}
              styleId={designStyles[(index * 3 + 1) % designStyles.length].id}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
