// Holds about.md to the shape its readers parse (README, "The shape"): one `# Heading` line,
// then plain paragraphs whose only markup is `[label](https://…)`. No dependencies.
import { readdirSync, readFileSync } from 'node:fs'

const failures = []
const about = readFileSync('about.md', 'utf8')
const blocks = about.trim().split(/\n\s*\n/)

if (!/^# \S[^\n]*$/.test(blocks[0] ?? '')) failures.push('about.md must open with one `# Heading` line.')
if (blocks.length < 2) failures.push('about.md needs at least one paragraph under its heading.')
for (const para of blocks.slice(1)) {
  const bare = para.replace(/\[[^\]\n]+\]\(https:\/\/[^)\s]+\)/g, '')
  if (/^\s*(#|[-+*] |\d+\. |>)/m.test(para) || /[*_`<>[\]]|\]\(/.test(bare)) {
    failures.push(`about.md: only plain paragraphs and [label](https://…) links: "${para.slice(0, 60)}…"`)
  }
}

const allowed = new Set(['.git', '.github', '.gitignore', 'AGENTS.md', 'CLAUDE.md', 'README.md', 'about.md', 'bun.lock', 'node_modules', 'package.json', 'scripts'])
for (const f of readdirSync('.')) {
  if (!allowed.has(f)) failures.push(`${f}: this repo holds only about.md and what checks it.`)
}

if (failures.length) {
  for (const f of failures) console.error(`✗ ${f}`)
  process.exit(1)
}
console.log(`✓ about.md: "${blocks[0].slice(2)}" and ${blocks.length - 1} paragraph(s), links only`)
