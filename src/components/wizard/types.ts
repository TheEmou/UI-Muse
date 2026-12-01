export type FocusKind = 'page' | 'component' | 'variant' | 'interaction'

/** 当前被 hover / 聚焦 / 选中的条目，驱动右侧焦点预览与动效播放 */
export interface FocusItem {
  kind: FocusKind
  id: string
  componentId?: string
}
