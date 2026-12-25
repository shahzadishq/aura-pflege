// Baut alle Seiten aus src/ nach docs/. Aufruf: node build.mjs
import { mkdirSync, writeFileSync, copyFileSync, readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { layout } from './src/layout.mjs'
import { pages } from './src/pages.mjs'
import { seiteV2 } from './src/v2/seite.mjs'
import { v3 } from './src/ruhig/v3.mjs'
import { v4 } from './src/ruhig/v4.mjs'
import { v8 } from './src/ruhig/v8.mjs'
import { v9 } from './src/ruhig/v9.mjs'
import { v10 } from './src/ruhig/v10.mjs'
import { v11 } from './src/ruhig/v11.mjs'
import { v16 } from './src/ruhig/v16.mjs'
import { v15 } from './src/ruhig/v15.mjs'
import { v14 } from './src/ruhig/v14.mjs'
import { v13 } from './src/ruhig/v13.mjs'
import { v5 } from './src/ruhig/v5.mjs'
import { v6 } from './src/ruhig/v6.mjs'
import { v7 } from './src/ruhig/v7.mjs'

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

// Version 2 der Startseite unter /v2/. Das geführte Formular kommt aus der gemeinsamen Quelle.
const lies = f => readFileSync(join(here, f), 'utf8')
const teil = (text, von, bis) => {
  const a = text.indexOf(von), b = text.indexOf(bis, a)
  if (a < 0 || b < 0) throw new Error(`Abschnitt fehlt: ${von}`)
  return text.slice(a, b)
}
mkdirSync(join(out, 'v2'), { recursive: true })
writeFileSync(join(out, 'v2/index.html'), seiteV2('../'))
writeFileSync(join(out, 'v2/style.css'), lies('src/v2/style.css') + teil(lies('src/style.css'), '/* Geführte Anfrage */', '/* Unterseiten */') + lies('src/v2/ende.css'))
writeFileSync(join(out, 'v2/main.js'), lies('src/v2/main.js') + teil(lies('src/main.js'), '// Formular füllt', '// Leistungen als Panorama') + 'formulare(); trichter()\n')

// Drei ruhige Entwürfe unter /v3/, /v4/ und /v5/
const neu = ['v3', 'v4', 'v8', 'v9', 'v10', 'v11', 'v13', 'v14', 'v15', 'v16'] // mit der neuen geführten Anfrage
for (const [v, seite] of Object.entries({ v3, v4, v5, v6, v7, v8, v9, v10, v11, v13, v14, v15, v16 })) {
  mkdirSync(join(out, v), { recursive: true })
  writeFileSync(join(out, v, 'style.css'), lies('src/ruhig/basis.css') + (['v8', 'v9'].includes(v) ? lies('src/ruhig/gemeinsam.css') : '') + lies(`src/ruhig/${v}.css`) + (neu.includes(v) ? lies('src/ruhig/anfrage.css') : ''))
  writeFileSync(join(out, v, 'main.js'), (v === 'v3' ? '' : lies('src/ruhig/auftritt.js')) + lies(`src/ruhig/${v}.js`).replace('/*TRICHTER*/', '')+ (['v6', 'v7', 'v8', 'v9'].includes(v) ? lies('src/ruhig/trichter.js') : '') + teil(lies('src/main.js'), 'function formulare()', '// Geführte Anfrage') + 'formulare()\n' + (neu.includes(v) ? lies('src/ruhig/anfrage.js') : ''))
  // Kennung aus dem Inhalt: nach jeder Änderung lädt der Browser Stil und Skript neu
  const kennung = f => createHash('sha1').update(readFileSync(join(out, v, f))).digest('hex').slice(0, 8)
  writeFileSync(join(out, v, 'index.html'), seite().replace('href="style.css"', `href="style.css?${kennung('style.css')}"`).replace('src="main.js"', `src="main.js?${kennung('main.js')}"`))
}
console.log(`${pages.length} Seiten gebaut`)
