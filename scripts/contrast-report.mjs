import { createServer } from 'vite'

const server = await createServer({ root: process.cwd(), appType: 'custom', logLevel: 'silent', server: { middlewareMode: true } })
const load = (p) => server.ssrLoadModule(`/src/${p}`)
const lum = (hex) => {
  const m = hex.match(/^#([0-9a-f]{6})$/i)
  if (!m) return 1
  const n = parseInt(m[1], 16)
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2]
}
const ratio = (a, b) => {
  const x = lum(a)
  const y = lum(b)
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}
try {
  const { designStyles } = await load('data/styles.ts')
  const rows = designStyles.map((s) => {
    const bg = s.tokens.surface.startsWith('#') ? s.tokens.surface : '#ffffff'
    const vals = ['success', 'warning', 'danger', 'info'].map((k) => ratio(s.tokens[k], bg))
    return { id: s.id, min: Math.min(...vals), danger: ratio(s.tokens.danger, bg) }
  })
  rows.sort((a, b) => a.min - b.min)
  console.log(rows.slice(0, 6).map((r) => `${r.id} min=${r.min.toFixed(2)} danger=${r.danger.toFixed(2)}`).join('\n'))
  console.log('overall min', Math.min(...rows.map((r) => r.min)).toFixed(2))
} finally {
  await server.close()
}
