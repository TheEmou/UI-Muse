import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { relative, resolve, sep } from 'node:path'
import { createZip } from './skill-archive.mjs'

const skillRoot = resolve('skills/ui-muse-design')
const outputPath = resolve('public/downloads/ui-muse-design-skill.zip')

const walk = (directory) =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(directory, entry.name)
    return entry.isDirectory() ? walk(path) : [path]
  })

const files = Object.fromEntries(
  walk(skillRoot)
    .sort()
    .map((path) => [
      `ui-muse-design/${relative(skillRoot, path).split(sep).join('/')}`,
      readFileSync(path, 'utf8'),
    ]),
)

mkdirSync(resolve('public/downloads'), { recursive: true })
writeFileSync(outputPath, createZip(files))
console.log(`已打包 ${Object.keys(files).length} 个 Skill 文件：${outputPath}`)
