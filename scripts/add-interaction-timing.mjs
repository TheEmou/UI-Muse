import { readFileSync, writeFileSync } from 'node:fs'

const timings = {
  'scroll-away-nav': { duration: '220ms', easing: 'cubic-bezier(.22,1,.36,1)', threshold: '24px' },
  'pull-to-refresh': { duration: '300ms', threshold: '64px' },
  'swipe-to-action': { duration: '200ms', threshold: '32px' },
  'long-press-menu': { duration: '120ms', threshold: '400ms 长按' },
  'drag-sheet': { duration: '260ms', threshold: '25 / 60 / 100% 停靠点' },
  'sticky-header': { threshold: 'top: 64px' },
  'stagger-reveal': { duration: '320ms', easing: 'ease-out', threshold: '40ms 间隔' },
  'infinite-scroll': { threshold: '200px 预加载距离' },
  'optimistic-feedback': { duration: '1.5s 提示停留', threshold: '0ms 本地更新' },
  'double-tap-like': { duration: '420ms', threshold: '300ms 连击窗口' },
  'undo-snackbar': { duration: '6s 默认停留', threshold: '10s 长文本' },
  'async-state-transition': { duration: '400ms 最短加载', threshold: '250ms 防抖' },
  'skeleton-to-content': { duration: '180ms 交叉淡入', threshold: '±2px 骨架对齐' },
  'focus-trap-restore': { duration: '180ms 打开 / 120ms 关闭', easing: 'ease-out' },
  'swipe-back': { duration: '220ms', threshold: '80px 或 0.5px/ms' },
  'drag-reorder': { duration: '220ms 落位', threshold: '160ms 长按' },
  'command-palette-keyboard': { duration: '180ms', threshold: '120ms 防抖' },
  'page-transition': { duration: '240ms', threshold: '12px 位移' },
  'shared-element-transition': { duration: '320ms 几何 / 180ms 遮罩', threshold: '60ms 错峰' },
  'web-scroll-header': { duration: '180ms', threshold: '16px 方向阈值' },
  'keyboard-avoidance': { duration: '180ms', threshold: '120px 触发间距' },
}

const path = 'src/data/interactions.ts'
const src = readFileSync(path, 'utf8')
let current = null
let filled = 0
const out = src
  .split('\n')
  .flatMap((line) => {
    const idMatch = line.match(/^ {4}id: '([^']+)',$/)
    if (idMatch) current = idMatch[1]
    if (current && /^ {4}params: '/.test(line)) {
      const timing = timings[current]
      if (!timing) return [line]
      filled += 1
      const indent = '    '
      const body = Object.entries(timing)
        .map(([key, value]) => `${indent}  ${key}: '${value}',`)
        .join('\n')
      return [line, `${indent}timing: {`, body, `${indent}},`]
    }
    return [line]
  })
  .join('\n')

writeFileSync(path, out)
console.log('filled', filled, 'of', Object.keys(timings).length)
