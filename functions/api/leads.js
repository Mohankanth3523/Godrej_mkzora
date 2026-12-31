// Cloudflare Pages: receives enquiries at /api/leads.
// Needs a KV namespace bound as LEADS, or a LEAD_WEBHOOK_URL secret, or both.
import { limited, MAX_BODY, parseLead } from '../../server/lead-rules.mjs'

const reply = (status, message) =>
  new Response(JSON.stringify({ message }), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } })

async function forward(url, record) {
  const sent = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(record),
    signal: AbortSignal.timeout(10_000),
  })
  if (!sent.ok) throw new Error(`webhook answered ${sent.status}`)
}

export async function onRequestPost({ request, env, waitUntil }) {
  // Requiring JSON stops other websites from posting plain forms here.
  if (!request.headers.get('content-type')?.startsWith('application/json')) return reply(415, 'Send JSON')

  let body
  try {
    const raw = await request.text()
    if (raw.length > MAX_BODY) return reply(400, 'Invalid request')
    body = JSON.parse(raw)
  } catch {
    return reply(400, 'Invalid request')
  }
  if (!body || typeof body !== 'object') return reply(400, 'Invalid request')
  if (body.website) return reply(200, 'Received') // hidden field, only bots fill it

  // Never thank a visitor for an enquiry that has nowhere to go.
  if (!env.LEADS && !env.LEAD_WEBHOOK_URL) {
    console.error('Enquiries are not set up: bind a KV namespace as LEADS or set LEAD_WEBHOOK_URL')
    return reply(503, 'Not set up')
  }

  const lead = parseLead(body)
  if (!lead) return reply(422, 'Check the details and try again')
  if (limited(request.headers.get('cf-connecting-ip') ?? 'unknown')) return reply(429, 'Too many enquiries. Try again later')

  const record = { receivedAt: new Date().toISOString(), consent: true, ...lead }
  try {
    if (env.LEADS) {
      await env.LEADS.put(`${record.receivedAt}-${crypto.randomUUID().slice(0, 8)}`, JSON.stringify(record))
      // Already saved, so a failed forward is logged, not shown to the visitor.
      if (env.LEAD_WEBHOOK_URL) waitUntil(forward(env.LEAD_WEBHOOK_URL, record).catch((e) => console.error('Lead saved, but not forwarded:', e.message)))
    } else {
      await forward(env.LEAD_WEBHOOK_URL, record)
    }
  } catch (error) {
    console.error('Lead could not be saved:', error.message)
    return reply(500, 'Not saved')
  }
  return reply(200, 'Received')
}
