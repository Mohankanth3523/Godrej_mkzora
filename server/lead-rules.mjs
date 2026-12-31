// Checks shared by the Node server and the Cloudflare function. No Node-only code here.
export const MAX_BODY = 8_000
const LIMIT = 8
const WINDOW_MS = 10 * 60_000
const recent = new Map()

// Leading = + - @ are removed so a value cannot run as a formula when leads are opened in a spreadsheet.
const text = (value, max) => (typeof value === 'string' ? value.replace(/[\x00-\x1f\x7f]/g, ' ').replace(/^[\s=+\-@]+/, '').trim().slice(0, max) : '')
const tracked = ['channel', 'referrer', 'landingPath', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id', 'gclid', 'fbclid']

export function parseLead(body) {
  const lead = {
    name: text(body.name, 80),
    phone: typeof body.phone === 'string' ? body.phone.slice(0, 14) : '',
    interest: text(body.interest, 60),
    callbackTime: text(body.callbackTime, 40),
    request: text(body.request, 80),
    source: text(body.source, 60),
  }
  const from = body.attribution && typeof body.attribution === 'object' ? body.attribution : {}
  for (const key of tracked) {
    const value = text(from[key], 300)
    if (value) lead[key] = value
  }
  const valid = lead.name.length >= 2 && /^\+91[6-9]\d{9}$/.test(lead.phone) && lead.interest && lead.callbackTime && body.consent === true
  return valid ? lead : null
}

export function limited(ip) {
  const now = Date.now()
  for (const [key, times] of recent) if (now - times.at(-1) > WINDOW_MS) recent.delete(key)
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (times.length >= LIMIT) return true
  recent.set(ip, [...times, now])
  return false
}
