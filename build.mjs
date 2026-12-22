// Static build: Tailwind CSS + esbuild bundle + server-side prerender into dist/
import * as esbuild from 'esbuild'
import { compile } from 'tailwindcss'
import { createRequire } from 'node:module'
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { createReadStream, statSync } from 'node:fs'
import path from 'node:path'

const require = createRequire(import.meta.url)
const common = { bundle: true, jsx: 'automatic', loader: { '.ino': 'text' }, define: { 'process.env.NODE_ENV': '"production"' }, logLevel: 'warning' }

async function css() {
  const files = (await readdir('src', { recursive: true })).filter((f) => /\.tsx?$/.test(f))
  const source = (await Promise.all(files.map((f) => readFile(path.join('src', f), 'utf8')))).join('\n')
  const candidates = [...new Set(source.split(/[\s"'`{}<>;]+/))]
  const compiler = await compile(await readFile('src/styles.css', 'utf8'), {
    base: process.cwd(),
    async loadStylesheet(id) {
      const file = require.resolve(id === 'tailwindcss' ? 'tailwindcss/index.css' : id)
      return { path: file, base: path.dirname(file), content: await readFile(file, 'utf8') }
    },
  })
  return (await esbuild.transform(compiler.build(candidates), { loader: 'css', minify: true })).code
}

async function build() {
  await rm('dist', { recursive: true, force: true })
  await mkdir('dist', { recursive: true })
  await cp('public', 'dist', { recursive: true })
  await esbuild.build({ ...common, entryPoints: ['src/main.tsx'], outfile: 'dist/app.js', minify: true, format: 'iife' })
  await esbuild.build({ ...common, entryPoints: ['src/server.tsx'], outfile: '.build/server.cjs', platform: 'node', format: 'cjs' })
  delete require.cache[path.resolve('.build/server.cjs')]
  const { render } = require(path.resolve('.build/server.cjs'))
  const html = (await readFile('index.html', 'utf8')).replace('<!--app-->', () => render())
  await writeFile('dist/index.html', html)
  await writeFile('dist/styles.css', await css())
  console.log('Built dist/')
}

await build()

if (process.argv.includes('--serve')) {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.pdf': 'application/pdf', '.woff': 'font/woff' }
  createServer((req, res) => {
    let file = path.join('dist', path.normalize(decodeURIComponent(req.url.split('?')[0])))
    try {
      if (statSync(file).isDirectory()) file = path.join(file, 'index.html')
      const { size } = statSync(file)
      const head = { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream', 'Accept-Ranges': 'bytes' }
      const m = /bytes=(\d*)-(\d*)/.exec(req.headers.range ?? '')
      const start = m?.[1] ? +m[1] : 0
      const end = m?.[2] ? +m[2] : size - 1
      res.writeHead(m ? 206 : 200, { ...head, 'Content-Length': end - start + 1, ...(m && { 'Content-Range': `bytes ${start}-${end}/${size}` }) })
      createReadStream(file, { start, end }).pipe(res)
    } catch { res.writeHead(404).end('Not found') }
  }).listen(5173, () => console.log('http://localhost:5173 (restart to rebuild)'))
}
