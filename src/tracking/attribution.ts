const params = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id', 'gclid', 'fbclid'] as const
const key = 'visit-source'

export type Attribution = Partial<Record<(typeof params)[number], string>> & { channel: string; referrer?: string; landingPath: string }

function read(): Attribution {
  const query = new URLSearchParams(location.search)
  const tags: Partial<Record<(typeof params)[number], string>> = {}
  for (const name of params) {
    const value = query.get(name)?.trim().slice(0, 300)
    // Campaign links sometimes carry an email address by mistake. It does not belong in lead data.
    if (value && !value.includes('@')) tags[name] = value
  }

  let referrer: string | undefined
  try {
    const host = new URL(document.referrer).hostname
    if (host !== location.hostname) referrer = host
  } catch { /* no referrer */ }

  const channel = tags.utm_source
    ? [tags.utm_source, tags.utm_medium].filter(Boolean).join(' / ')
    : tags.gclid ? 'google / cpc' : tags.fbclid ? 'facebook or instagram' : referrer ?? 'direct'
  return { ...tags, channel, ...(referrer && { referrer }), landingPath: location.pathname }
}

let current: Attribution | undefined

/**
 * Where this visit came from. Kept for the browser tab only, so it survives a reload.
 * A new campaign link or outside referrer replaces it; a plain reload does not.
 */
export function attribution(): Attribution {
  if (current) return current
  const fresh = read()
  try {
    const saved = sessionStorage.getItem(key)
    current = saved && fresh.channel === 'direct' ? (JSON.parse(saved) as Attribution) : fresh
    sessionStorage.setItem(key, JSON.stringify(current))
  } catch {
    current = fresh // storage blocked
  }
  return current
}
