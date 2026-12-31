// Production server: the built site plus /api/leads. No dependencies.
import { createReadStream } from 'node:fs'
import { readFile, stat } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, join, normalize, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'
import { gzip } from 'node:zlib'
import { createLeadHandler } from './leads.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const leads = createLeadHandler({
  dataDir: process.env.LEAD_DATA_DIR ?? join(root, 'data'),
  webhookUrl: process.env.LEAD_WEBHOOK_URL,
})

const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.pdf': 'application/pdf',
}

const compressible = new Set(['.html', '.js', '.css', '.svg'])
const zipped = new Map()
async function compress(file, modified) {
  const known = zipped.get(file)
  if (known?.modified === modified) return known.body
  const body = await promisify(gzip)(await readFile(file))
  zipped.set(file, { modified, body })
  return body
}

const server = createServer(async (req, res) => {
  try {
    const { pathname } = new URL(req.url, 'http://localhost')
    if (pathname === '/api/leads') return await leads(req, res)
    if (req.method !== 'GET' && req.method !== 'HEAD') return res.writeHead(405).end()

    const file = normalize(join(dist, decodeURIComponent(pathname === '/' ? '/index.html' : pathname)))
    const info = file.startsWith(dist + sep) ? await stat(file).catch(() => null) : null
    if (!info?.isFile()) return res.writeHead(404, { 'content-type': 'text/plain' }).end('Not found')

    const zip = compressible.has(extname(file)) && /\bgzip\b/.test(req.headers['accept-encoding'] ?? '') ? await compress(file, info.mtimeMs) : null
    res.writeHead(200, {
      'content-type': types[extname(file)] ?? 'application/octet-stream',
      'content-length': zip ? zip.length : info.size,
      ...(zip && { 'content-encoding': 'gzip' }),
      vary: 'accept-encoding',
      'cache-control': pathname.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'public, max-age=600',
      'x-content-type-options': 'nosniff',
      'x-frame-options': 'SAMEORIGIN',
      'referrer-policy': 'strict-origin-when-cross-origin',
    })
    if (req.method === 'HEAD') return res.end()
    if (zip) return res.end(zip)
    createReadStream(file).on('error', () => res.destroy()).pipe(res)
  } catch {
    if (!res.headersSent) res.writeHead(400)
    res.end()
  }
})

const port = Number(process.env.PORT ?? 8080)
server.listen(port, () => console.log(`Vanantara is running at http://localhost:${port}`))
