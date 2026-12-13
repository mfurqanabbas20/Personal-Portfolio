// Runs after `vite build`. Crawlers that don't execute JavaScript (most AI bots) would
// otherwise see an empty page, so the finished HTML is written into dist/index.html.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'

const root = fileURLToPath(new URL('..', import.meta.url))
const ssrDir = `${root}dist-ssr`

await build({ root, logLevel: 'warn', build: { ssr: 'src/entry-server.jsx', outDir: ssrDir, emptyOutDir: true } })
const { render, jsonLd, sitemap, llmsTxt } = await import(new URL('../dist-ssr/entry-server.js', import.meta.url))

const today = new Date().toISOString().slice(0, 10)
const file = `${root}dist/index.html`
const slots = {
  '<!--json-ld-->': `<script type="application/ld+json">${JSON.stringify(jsonLd(today)).replace(/</g, '\\u003c')}</script>`,
  '<div id="root"></div>': `<div id="root">${render()}</div>`,
}

let html = readFileSync(file, 'utf8')
for (const [slot, value] of Object.entries(slots)) {
  if (!html.includes(slot)) throw new Error(`index.html is missing ${slot}`)
  html = html.replace(slot, () => value)
}

writeFileSync(file, html)
writeFileSync(`${root}dist/sitemap.xml`, sitemap(today))
writeFileSync(`${root}dist/llms.txt`, llmsTxt())
rmSync(ssrDir, { recursive: true })
console.log(`Prerendered index.html (${Math.round(html.length / 1024)} kB), sitemap.xml and llms.txt`)
