import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { en, zh } from './messages'
import { applyContentLocale } from './contentLocale'

export type Lang = 'zh' | 'en'

const STORAGE_KEY = 'ui-muse-lang'
const dictionaries: Record<Lang, unknown> = { zh, en }

const lookup = (lang: Lang, path: string): unknown =>
  path.split('.').reduce<unknown>((node, key) => {
    if (node && typeof node === 'object' && key in (node as Record<string, unknown>)) {
      return (node as Record<string, unknown>)[key]
    }
    return undefined
  }, dictionaries[lang])

const interpolate = (template: string, vars?: Record<string, string | number>) =>
  vars ? template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? `{${key}}`)) : template

interface I18nValue {
  lang: Lang
  setLang: (lang: Lang) => void
  /** 取一条文案，支持 {name} 占位符；缺译时回落到中文，再回落到 key 本身 */
  t: (path: string, vars?: Record<string, string | number>) => string
  /** 取一组文案（导航、步骤名、要点列表） */
  list: (path: string) => string[]
}

const I18nContext = createContext<I18nValue | null>(null)

const readStored = (): Lang => {
  if (typeof localStorage === 'undefined') return 'zh'
  const saved = localStorage.getItem(STORAGE_KEY)
  return saved === 'en' || saved === 'zh' ? saved : 'zh'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readStored)

  // 语言确定后立即把内容层正文换成对应语言，子组件随后的渲染就能读到
  applyContentLocale(lang)

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // 隐私模式下 localStorage 不可写，忽略即可
    }
  }, [lang])

  const setLang = useCallback((next: Lang) => setLangState(next), [])

  const value = useMemo<I18nValue>(() => {
    const t: I18nValue['t'] = (path, vars) => {
      const hit = lookup(lang, path) ?? lookup('zh', path)
      return typeof hit === 'string' ? interpolate(hit, vars) : path
    }
    const list: I18nValue['list'] = (path) => {
      const hit = lookup(lang, path) ?? lookup('zh', path)
      return Array.isArray(hit) ? (hit as string[]) : []
    }
    return { lang, setLang, t, list }
  }, [lang, setLang])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) throw new Error('useI18n must be used inside I18nProvider')
  return context
}

export const isLang = (value: string): value is Lang => value === 'zh' || value === 'en'
