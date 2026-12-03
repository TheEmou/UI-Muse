import { readFileSync, writeFileSync } from 'node:fs'

const path = 'src/data/styles.ts'
const src = readFileSync(path, 'utf8')

const LIGHT = { success: '#15803d', warning: '#b45309', danger: '#dc2626', info: '#1d4ed8' }
const DARK = { success: '#4ade80', warning: '#fbbf24', danger: '#f87171', info: '#60a5fa' }

const luminance = (hex) => {
  const m = hex.match(/^#([0-9a-f]{6})$/i)
  if (!m) return 1
  const n = parseInt(m[1], 16)
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2]
}

let blocks = 0
const out = src.split(/(?=^  defineStyle\(\{)/m).map((block) => {
  if (!block.includes('tokens: {')) return block
  const surface = block.match(/^ {6}surface: '([^']+)',$/m)?.[1] ?? '#ffffff'
  const palette = surface.startsWith('#') && luminance(surface) < 0.2 ? DARK : LIGHT
  blocks += 1
  return block.replace(
    /^( {6})fieldShadow: '[^']*',$/m,
    (line, indent) =>
      `${line}\n${indent}success: '${palette.success}',\n${indent}warning: '${palette.warning}',\n${indent}danger: '${palette.danger}',\n${indent}info: '${palette.info}',`,
  )
})
writeFileSync(path, out.join(''))
console.log('blocks with tokens:', blocks)
