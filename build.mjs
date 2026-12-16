// Baut alle Seiten aus src/ nach docs/. Aufruf: node build.mjs
import { mkdirSync, writeFileSync, copyFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { layout } from './src/layout.mjs'
import { pages } from './src/pages.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const out = join(here, 'docs')
for (const page of pages) {
  const root = page.slug ? '../' : './'
  const file = join(out, page.slug, 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, layout(page, root))
}
copyFileSync(join(here, 'src/style.css'), join(out, 'assets/style.css'))
copyFileSync(join(here, 'src/main.js'), join(out, 'assets/main.js'))
writeFileSync(join(out, '.nojekyll'), '')
console.log(`${pages.length} Seiten gebaut`)
