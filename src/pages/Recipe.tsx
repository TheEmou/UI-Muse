import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Download, Layers, Sparkles, Trash2 } from 'lucide-react'
import { useAppStore, recipeCount } from '@/store/useAppStore'
import { getStyle } from '@/data/styles'
import { componentMap } from '@/data/components'
import { variantMap } from '@/data/variants'
import { interactionMap } from '@/data/interactions'
import { buildPrompt } from '@/lib/prompt'
import { ScopeSwitch } from '@/components/ui/ScopeSwitch'
import { CopyButton } from '@/components/ui/CopyButton'
import { downloadFile } from '@/lib/utils'

export function RecipePage() {
  const recipe = useAppStore((s) => s.recipe)
  const toggleRecipeItem = useAppStore((s) => s.toggleRecipeItem)
  const setRecipePlatform = useAppStore((s) => s.setRecipePlatform)
  const clearRecipe = useAppStore((s) => s.clearRecipe)
  const [note, setNote] = useState('')

  const count = recipeCount(recipe)
  const prompt = useMemo(() => buildPrompt({ recipe, note }), [recipe, note])

  const groups = [
    {
      kind: 'style' as const,
      label: '视觉风格',
      ids: recipe.styleIds,
      name: (id: string) => getStyle(id).name,
      sub: (id: string) => getStyle(id).nameEn,
    },
    {
      kind: 'component' as const,
      label: '组件',
      ids: recipe.componentIds,
      name: (id: string) => componentMap[id]?.name ?? id,
      sub: (id: string) => componentMap[id]?.nameCn ?? '',
    },
    {
      kind: 'variant' as const,
      label: '形态变体',
      ids: recipe.variantIds,
      name: (id: string) => variantMap[id]?.name ?? id,
      sub: (id: string) => componentMap[variantMap[id]?.componentId ?? '']?.name ?? '',
    },
    {
      kind: 'interaction' as const,
      label: '交互模式',
      ids: recipe.interactionIds,
      name: (id: string) => interactionMap[id]?.name ?? id,
      sub: (id: string) => interactionMap[id]?.nameEn ?? '',
    },
  ]

  return (
    <div className="shell py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
        <div>
          <p className="label-xs">Design Recipe</p>
          <h1 className="mt-2 flex items-center gap-2 text-3xl font-semibold tracking-tight text-ink">
            我的配方
            <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[12px] font-medium text-accent">{count}</span>
          </h1>
          <p className="mt-2 max-w-2xl text-[13px] leading-6 text-muted">
            把选中的风格、组件、变体与交互打包成一段「设计规格补充」——可整段追加到任意开发提示词末尾，交给 AI 或同事都不会跑偏。
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ScopeSwitch value={recipe.platform} onChange={setRecipePlatform} />
          {count > 0 && (
            <button onClick={clearRecipe} className="btn-ghost text-muted hover:text-red-500">
              <Trash2 size={14} /> 清空
            </button>
          )}
        </div>
      </div>

      {count === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-line px-6 py-14 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent-soft text-accent">
            <Layers size={22} />
          </span>
          <p className="mt-4 text-[15px] font-medium text-ink">配方还是空的</p>
          <p className="mt-1.5 text-[12.5px] text-muted">
            在任意组件、变体、交互或风格卡片上点「+」，或者直接跟着定调向导走四步。
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Link to="/wizard" className="btn-primary">
              <Sparkles size={14} /> 打开定调向导
            </Link>
            <Link to="/variants" className="btn-ghost">
              浏览变体库
            </Link>
            <Link to="/interactions" className="btn-ghost">
              浏览交互库
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[330px_minmax(0,1fr)]">
          <aside className="space-y-4">
            {groups.map((group) =>
              group.ids.length === 0 ? null : (
                <section key={group.kind} className="rounded-2xl border border-line bg-surface p-3.5">
                  <div className="flex items-center justify-between">
                    <p className="text-[12px] font-semibold text-ink">{group.label}</p>
                    <span className="text-[10.5px] text-faint">{group.ids.length}</span>
                  </div>
                  <div className="mt-2 space-y-1.5">
                    {group.ids.map((id) => (
                      <div
                        key={id}
                        className="flex items-center gap-2 rounded-lg border border-line bg-canvas px-2.5 py-1.5"
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[12px] font-medium text-ink">{group.name(id)}</span>
                          <span className="block truncate font-mono text-[9.5px] text-faint">{group.sub(id)}</span>
                        </span>
                        <button
                          onClick={() => toggleRecipeItem(group.kind, id)}
                          aria-label="移除"
                          className="text-faint transition hover:text-red-500"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              ),
            )}

            <section className="rounded-2xl border border-line bg-surface p-3.5">
              <p className="text-[12px] font-semibold text-ink">追加备注（可选）</p>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                placeholder="例如：只做移动端 H5，不改后端接口…"
                className="mt-2 w-full resize-none rounded-lg border border-line bg-canvas px-2.5 py-2 text-[11.5px] leading-5 text-ink outline-none placeholder:text-faint focus:border-accent/50"
              />
            </section>
          </aside>

          <section className="overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="text-[13px] font-semibold text-ink">提示词预览</span>
                <span className="chip">{prompt.length} 字符</span>
              </div>
              <div className="flex items-center gap-2">
                <CopyButton text={prompt} label="复制提示词" copiedLabel="已复制" variant="solid" />
                <button
                  onClick={() => downloadFile('ui-muse-recipe.md', prompt, 'text/markdown;charset=utf-8')}
                  className="btn-ghost !px-2.5 !py-1.5 !text-[11.5px]"
                >
                  <Download size={12} /> .md
                </button>
                <button
                  onClick={() => downloadFile('ui-muse-recipe.json', JSON.stringify({ ...recipe, note }, null, 2), 'application/json;charset=utf-8')}
                  className="btn-ghost !px-2.5 !py-1.5 !text-[11.5px]"
                >
                  <Download size={12} /> .json
                </button>
              </div>
            </div>
            <pre className="max-h-[640px] overflow-auto whitespace-pre-wrap break-words px-4 py-4 font-mono text-[11.5px] leading-6 text-muted">
              {prompt}
            </pre>
            <div className="flex items-start gap-2 border-t border-line px-4 py-3 text-[11px] leading-5 text-faint">
              <ArrowRight size={12} className="mt-0.5 shrink-0" />
              用法：整段追加到需求描述或开发提示词末尾即可；与原始需求冲突时以原始需求为准。
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
