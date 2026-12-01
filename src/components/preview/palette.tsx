import { createContext, useContext, type ReactNode } from 'react'

/**
 * 当前上下文选定的配色组。定调向导在整棵预览树上挂一次，
 * 所有缩略图与交互演示自动跟随，不必逐层传 props。
 */
const PaletteContext = createContext<string | null>(null)

export function PaletteProvider({ paletteId, children }: { paletteId: string | null; children: ReactNode }) {
  return <PaletteContext.Provider value={paletteId}>{children}</PaletteContext.Provider>
}

export const usePaletteId = () => useContext(PaletteContext)
