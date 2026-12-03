import { useEffect, useMemo, useState } from 'react'
import { ChevronRight, LayoutGrid } from 'lucide-react'
import type { CategoryId } from '@/types'
import { categories } from '@/data/categories'
import { Collapse } from '@/components/ui/Collapse'
import { components } from '@/data/components'
import { useI18n } from '@/i18n'
import { labelsFor, pickName } from '@/i18n/labels'
import { cn } from '@/lib/utils'

interface CategoryTreeProps {
  activeCategory: CategoryId | 'all'
  activeSub?: string
  onSelect: (category: CategoryId | 'all', sub?: string) => void
}

export function CategoryTree({ activeCategory, activeSub, onSelect }: CategoryTreeProps) {
  const { t, lang } = useI18n()
  const labels = labelsFor(lang)
  const [openId, setOpenId] = useState<CategoryId | null>(() =>
    activeCategory === 'all' ? null : activeCategory,
  )

  // 外部分类（URL、搜索、快捷入口）变了就展开对应分组；手风琴只留一个
  useEffect(() => {
    if (activeCategory !== 'all') setOpenId(activeCategory)
  }, [activeCategory])

  const counts = useMemo(() => {
    const byCategory: Record<string, number> = {}
    const bySub: Record<string, number> = {}
    components.forEach((c) => {
      byCategory[c.category] = (byCategory[c.category] ?? 0) + 1
      if (c.subCategory) bySub[c.subCategory] = (bySub[c.subCategory] ?? 0) + 1
    })
    return { byCategory, bySub }
  }, [])

  const toggle = (id: CategoryId) => setOpenId((prev) => (prev === id ? null : id))

  return (
    <nav aria-label={t('ui.categoryNav')} className="space-y-0.5">
      <button
        onClick={() => {
          onSelect('all')
          setOpenId(null)
        }}
        className={cn(
          'flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] transition',
          activeCategory === 'all'
            ? 'bg-accent-soft font-semibold text-accent'
            : 'text-muted hover:bg-elevated hover:text-ink',
        )}
      >
        <LayoutGrid size={14} />
        <span className="flex-1 text-left">{t('ui.allComponents')}</span>
        <span className="text-[10px] text-faint">{components.length}</span>
      </button>

      {categories.map((category) => {
        const isActive = activeCategory === category.id
        const isOpen = openId === category.id
        return (
          <div key={category.id}>
            <div
              className={cn(
                'flex items-center rounded-lg pr-1 transition',
                isActive && !activeSub ? 'bg-accent-soft' : 'hover:bg-elevated',
              )}
            >
              <button
                onClick={() => {
                  onSelect(category.id)
                  setOpenId(category.id)
                }}
                className={cn(
                  'flex flex-1 items-center gap-2 px-2.5 py-2 text-[13px]',
                  isActive ? 'font-semibold text-accent' : 'text-muted',
                )}
              >
                <span className="flex-1 text-left">{labels.category[category.id] ?? category.name}</span>
                <span className="text-[10px] text-faint">{counts.byCategory[category.id] ?? 0}</span>
              </button>
              <button
                onClick={() => toggle(category.id)}
                aria-label={isOpen ? t('ui.collapse') : t('ui.expand')}
                className="flex h-6 w-6 items-center justify-center rounded text-faint transition hover:text-ink"
              >
                <ChevronRight size={13} className={cn('transition-transform', isOpen && 'rotate-90')} />
              </button>
            </div>

            <Collapse open={isOpen} className="mb-1 ml-3 border-l border-line pl-2">
                {category.children.map((child) => (
                  <button
                    key={child.id}
                    onClick={() => {
                      onSelect(category.id, child.id)
                      setOpenId(category.id)
                    }}
                    className={cn(
                      'flex w-full items-center gap-1 rounded-md px-2 py-1.5 text-left text-[12px] transition',
                      activeSub === child.id
                        ? 'bg-accent-soft font-medium text-accent'
                        : 'text-faint hover:text-ink',
                    )}
                  >
                    <span className="flex-1">{pickName(lang, child)}</span>
                    <span className="text-[9px] opacity-70">{counts.bySub[child.id] ?? 0}</span>
                  </button>
                ))}
            </Collapse>
          </div>
        )
      })}
    </nav>
  )
}
