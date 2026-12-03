import type { StyleTokens } from '@/types'

/**
 * 语义色的派生态。
 *
 * 每个风格只为 success / warning / danger / info 给一个基准色，
 * hover / active / soft / border 一律用 `color-mix` 现算：
 * - 浅底风格往黑里压，深底风格往白里提，保证 hover 永远是「更用力」而不是更糊；
 * - soft 是 12% 语义色 + 表面色，用作错误横幅、成功提示的底色；
 * - border 是 32% 语义色 + 分割线色，比 soft 更清楚但不抢文字。
 *
 * 这样新增风格时不用再手写 4 × 3 个色值，也不会出现「暗色风格 hover 反而变暗」。
 */
export const semanticKeys = ['success', 'warning', 'danger', 'info'] as const
export type SemanticKey = (typeof semanticKeys)[number]

export interface SemanticColorSet {
  base: string
  hover: string
  active: string
  soft: string
  border: string
}

const parseHex = (value: string): [number, number, number] | null => {
  const hex = value.trim().replace('#', '')
  if (!/^[0-9a-f]{3}$|^[0-9a-f]{6}$/i.test(hex)) return null
  const full = hex.length === 3 ? hex.split('').map((char) => char + char).join('') : hex
  return [
    Number.parseInt(full.slice(0, 2), 16),
    Number.parseInt(full.slice(2, 4), 16),
    Number.parseInt(full.slice(4, 6), 16),
  ]
}

const channelLuminance = (value: number) => {
  const c = value / 255
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}

/** 表面色是否够暗：决定 hover / active 往白提还是往黑压 */
export function isDarkSurface(tokens: Pick<StyleTokens, 'surface'>): boolean {
  const rgb = parseHex(tokens.surface)
  if (!rgb) return false
  const [r, g, b] = rgb.map(channelLuminance)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.42
}

/** 单个语义色的完整色组，全部是可直接写进 CSS 的值 */
export function deriveSemanticColor(base: string, dark: boolean): SemanticColorSet {
  const edge = dark ? '#ffffff' : '#000000'
  return {
    base,
    hover: `color-mix(in srgb, ${base} ${dark ? 84 : 88}%, ${edge})`,
    active: `color-mix(in srgb, ${base} ${dark ? 72 : 76}%, ${edge})`,
    soft: `color-mix(in srgb, ${base} 12%, var(--pv-surface))`,
    border: `color-mix(in srgb, ${base} 32%, var(--pv-line))`,
  }
}

export function semanticColorSet(tokens: StyleTokens): Record<SemanticKey, SemanticColorSet> {
  const dark = isDarkSurface(tokens)
  return Object.fromEntries(semanticKeys.map((key) => [key, deriveSemanticColor(tokens[key], dark)])) as Record<
    SemanticKey,
    SemanticColorSet
  >
}

/** 预览用的 CSS 变量：--pv-success / -hover / -active / -soft / -border … */
export function semanticCssVariables(tokens: StyleTokens): Record<string, string> {
  const set = semanticColorSet(tokens)
  return Object.fromEntries(
    semanticKeys.flatMap((key) => [
      [`--pv-${key}`, set[key].base],
      [`--pv-${key}-hover`, set[key].hover],
      [`--pv-${key}-active`, set[key].active],
      [`--pv-${key}-soft`, set[key].soft],
      [`--pv-${key}-border`, set[key].border],
    ]),
  )
}

/** Tailwind 导出里的嵌套写法：success: { DEFAULT, hover, active, soft, border } */
export function semanticTailwindColors(tokens: StyleTokens) {
  const set = semanticColorSet(tokens)
  return Object.fromEntries(
    semanticKeys.map((key) => [
      key,
      {
        DEFAULT: set[key].base,
        hover: set[key].hover,
        active: set[key].active,
        soft: set[key].soft,
        border: set[key].border,
      },
    ]),
  )
}
