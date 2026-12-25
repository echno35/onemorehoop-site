// GitHub Pages has no SPA fallback: give every route its own HTML file so direct
// links return 200, and use the same shell as 404.html for unknown addresses.
import { copyFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'

const routes = ['oyunlar', 'oyunlar/cozy-japanese-restaurant', 'hakkimizda', 'kucuk-dunyamiz', 'iletisim', 'basin']
const shell = join('dist', 'index.html')

copyFileSync(shell, join('dist', '404.html'))
for (const route of routes) {
  const target = join('dist', `${route}.html`)
  mkdirSync(dirname(target), { recursive: true })
  copyFileSync(shell, target)
}
