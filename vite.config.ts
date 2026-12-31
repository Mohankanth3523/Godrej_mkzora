import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import { createLeadHandler } from './server/leads.mjs'
import site from './site.config.json' with { type: 'json' }

const missing = [
  !/^[6-9]\d{9}$/.test(site.phone) && 'a 10-digit phone number',
  !site.operator && 'the site operator',
  !site.privacyEmail && 'a privacy contact email',
].filter(Boolean)

/** Same lead endpoint in `npm run dev` as in production. */
const leadApi: Plugin = {
  name: 'lead-api',
  configureServer(server) {
    const handle = createLeadHandler({ dataDir: fileURLToPath(new URL('./data', import.meta.url)), webhookUrl: undefined })
    server.middlewares.use('/api/leads', (req, res) => void handle(req, res))
  },
}

/** Search engines are kept out until the launch details in site.config.json are complete. */
const launchGate: Plugin = {
  name: 'launch-gate',
  transformIndexHtml() {
    const tags = []
    if (missing.length) tags.push({ tag: 'meta', attrs: { name: 'robots', content: 'noindex' } })
    if (site.siteUrl) {
      tags.push({ tag: 'link', attrs: { rel: 'canonical', href: site.siteUrl } })
      const image = new URL('/images/share.jpg', site.siteUrl).href
      tags.push({ tag: 'meta', attrs: { property: 'og:url', content: site.siteUrl } })
      tags.push({ tag: 'meta', attrs: { property: 'og:image', content: image }, injectTo: 'head-prepend' as const })
      tags.push({ tag: 'meta', attrs: { name: 'twitter:image', content: image } })
    }
    return tags
  },
  closeBundle() {
    if (missing.length) console.warn(`\nNot ready to launch. Add to site.config.json: ${missing.join(', ')}. The site is hidden from search engines until then.`)
  },
}

export default defineConfig({ plugins: [react(), tailwindcss(), leadApi, launchGate] })
