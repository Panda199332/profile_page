import { readFile, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const root = process.cwd()
const indexPath = path.join(root, 'dist', 'index.html')
const serverEntry = path.join(root, 'dist-ssr', 'entry-server.js')
const marker = '<div id="root"></div>'

const template = await readFile(indexPath, 'utf8')
const { render } = await import(pathToFileURL(serverEntry).href)
const appHtml = render()

if (!template.includes(marker)) {
  throw new Error(`Prerender marker not found in ${indexPath}`)
}

const html = template.replace(marker, `<div id="root">${appHtml}</div>`)
await writeFile(indexPath, html)

console.log(`Prerendered ${appHtml.length} characters into dist/index.html`)
