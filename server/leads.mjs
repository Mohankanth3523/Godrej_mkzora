// Receives enquiries. Saves each one to data/leads.jsonl, then forwards it if LEAD_WEBHOOK_URL is set.
import { appendFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { limited, MAX_BODY, parseLead } from './lead-rules.mjs'

async function readJson(req) {
  let raw = ''
  for await (const chunk of req) {
    raw += chunk
    if (raw.length > MAX_BODY) throw new Error('too large')
  }
  const body = JSON.parse(raw)
  if (!body || typeof body !== 'object') throw new Error('not an object')
  return body
}

export function createLeadHandler({ dataDir, webhookUrl }) {
  return async (req, res) => {
    const reply = (status, message) => {
      res.writeHead(status, { 'content-type': 'application/json', 'cache-control': 'no-store' })
      res.end(JSON.stringify({ message }))
    }
    if (req.method !== 'POST') return reply(405, 'Use POST')
    // Requiring JSON stops other websites from posting plain forms here.
    if (!req.headers['content-type']?.startsWith('application/json')) return reply(415, 'Send JSON')

    let body
    try {
      body = await readJson(req)
    } catch {
      return reply(400, 'Invalid request')
    }
    if (body.website) return reply(200, 'Received') // hidden field, only bots fill it
    const lead = parseLead(body)
    if (!lead) return reply(422, 'Check the details and try again')
    if (limited(req.socket.remoteAddress)) return reply(429, 'Too many enquiries. Try again later')

    const record = { receivedAt: new Date().toISOString(), consent: true, ...lead }
    try {
      await mkdir(dataDir, { recursive: true })
      await appendFile(join(dataDir, 'leads.jsonl'), JSON.stringify(record) + '\n')
    } catch (error) {
      console.error('Lead could not be saved:', error.message)
      return reply(500, 'Not saved')
    }
    reply(200, 'Received')

    // The lead is already safe on disk, so a failed forward is logged, not shown to the visitor.
    if (webhookUrl) {
      try {
        const sent = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(record),
          signal: AbortSignal.timeout(10_000),
        })
        if (!sent.ok) console.error('Lead saved, but the webhook answered', sent.status)
      } catch (error) {
        console.error('Lead saved, but not forwarded:', error.message)
      }
    }
  }
}
