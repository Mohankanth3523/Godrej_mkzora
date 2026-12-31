import { site } from '../site'

type Queue = ((...args: unknown[]) => void) & { callMethod?: (...args: unknown[]) => void; queue: unknown[][]; push?: unknown; loaded?: boolean; version?: string }
declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; fbq?: Queue; _fbq?: Queue }
}

const key = 'analytics-consent'
export type Choice = 'yes' | 'no' | null

export const analyticsConfigured = !!(site.ga4 || site.metaPixel)

export function savedChoice(): Choice {
  try {
    const value = localStorage.getItem(key)
    return value === 'yes' || value === 'no' ? value : null
  } catch {
    return null
  }
}

function addScript(src: string) {
  const script = document.createElement('script')
  script.async = true
  script.src = src
  document.head.append(script)
}

function startGa4(id: string) {
  window.dataLayer = []
  // gtag.js needs the arguments object itself, not an array.
  window.gtag = function () { window.dataLayer!.push(arguments) }
  window.gtag('js', new Date())
  window.gtag('config', id)
  addScript(`https://www.googletagmanager.com/gtag/js?id=${id}`)
}

function startMetaPixel(id: string) {
  const fbq = ((...args: unknown[]) => { fbq.callMethod ? fbq.callMethod(...args) : fbq.queue.push(args) }) as Queue
  fbq.queue = []
  fbq.push = fbq
  fbq.loaded = true
  fbq.version = '2.0'
  window.fbq = window._fbq = fbq
  // Off: the pixel's automatic mode reads button and form details from the page.
  fbq('set', 'autoConfig', false, id)
  fbq('init', id)
  fbq('track', 'PageView')
  addScript('https://connect.facebook.net/en_US/fbevents.js')
}

let started = false
/** Loads nothing unless an ID is configured and the visitor has agreed. */
export function startAnalytics() {
  if (started || savedChoice() !== 'yes') return
  started = true
  if (site.ga4) startGa4(site.ga4)
  if (site.metaPixel) startMetaPixel(site.metaPixel)
}

export function saveChoice(choice: Choice) {
  try {
    choice ? localStorage.setItem(key, choice) : localStorage.removeItem(key)
  } catch { /* storage blocked: the visitor is asked again next time */ }
  if (choice === 'yes') startAnalytics()
}

type Event = 'enquiry_open' | 'generate_lead' | 'enquiry_error' | 'whatsapp_click' | 'call_click' | 'asset_download'
const metaEvents: Partial<Record<Event, string>> = { generate_lead: 'Lead', whatsapp_click: 'Contact', call_click: 'Contact' }

/** `details` is limited to these keys so names and phone numbers cannot reach an analytics company. */
export function track(event: Event, details: { source: string; request?: string; home?: string }) {
  window.gtag?.('event', event, { cta_source: details.source, request: details.request, home: details.home })
  const meta = metaEvents[event]
  if (meta) window.fbq?.('track', meta, { content_name: details.request ?? event, content_category: details.source })
}
