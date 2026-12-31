import type { Enquiry } from '../ds'
import { attribution } from '../tracking/attribution'

const endpoint = import.meta.env.VITE_LEAD_ENDPOINT || '/api/leads'

/** Rejects, with a message for the visitor, unless the server confirms it has the enquiry. */
export async function submitLead(enquiry: Enquiry, request: string, source: string) {
  let response: Response
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ...enquiry, request, source, attribution: attribution() }),
      signal: AbortSignal.timeout(15_000),
    })
  } catch {
    throw new Error('Your enquiry was not sent. Check your connection and try again.')
  }
  if (response.ok) return
  throw new Error(
    response.status === 429
      ? 'We have had several enquiries from your connection. Wait 10 minutes and try again.'
      : 'Your enquiry was not sent because of a problem on our side. Please try again.',
  )
}
