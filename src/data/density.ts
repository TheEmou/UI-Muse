import type { DensityLevel, DensitySpec } from '@/types'

/**
 * 全站唯一的控件密度刻度。
 *
 * 以前有两套说法：变体家族里的「信息密度」与可选项里的「紧凑 / compact」。
 * 现在分工明确——
 * - 这里的 `DensityLevel` 只描述控件尺寸（行高、控件高、字号、间距）；
 * - 变体家族 `content`（信息承载）描述一屏装多少信息，与尺寸无关。
 *
 * 任何新增的紧凑类可选项都必须挂到这三档之一，不再自造 `xxx-compact` 作为独立概念。
 */
export const densityLevels: DensitySpec[] = [
  {
    level: 'compact',
    name: '紧凑',
    nameEn: 'Compact',
    desc: '工具栏、表格行、筛选条：一屏尽量多放，但不牺牲可读性。',
    rowHeight: '36px',
    controlHeight: '32px',
    fontSize: '12px',
    gap: '6px',
  },
  {
    level: 'standard',
    name: '标准',
    nameEn: 'Standard',
    desc: '默认档，绝大多数页面与表单使用这一档。',
    rowHeight: '44px',
    controlHeight: '40px',
    fontSize: '13px',
    gap: '8px',
  },
  {
    level: 'comfortable',
    name: '宽松',
    nameEn: 'Comfortable',
    desc: '触屏主导、老年用户或以浏览为主的页面；移动端主操作可放大到 48px。',
    rowHeight: '56px',
    controlHeight: '48px',
    fontSize: '14px',
    gap: '12px',
  },
]

export const densityMap: Record<DensityLevel, DensitySpec> = Object.fromEntries(
  densityLevels.map((item) => [item.level, item]),
) as Record<DensityLevel, DensitySpec>

export const densityLevelIds = densityLevels.map((item) => item.level)

/** 提示词里的密度行，例如「密度：紧凑（行高 36px / 控件 32px / 字号 12px / 间距 6px）」 */
export const densityPromptLine = (level: DensityLevel): string => {
  const spec = densityMap[level]
  if (!spec) return ''
  return `密度：${spec.name}（行高 ${spec.rowHeight} / 控件 ${spec.controlHeight} / 字号 ${spec.fontSize} / 间距 ${spec.gap}）`
}
