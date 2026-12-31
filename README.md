# Godrej Vanantara landing page

```
npm install
npm run dev      # http://localhost:5173, style guide at /guide.html
npm run build
npm start        # serves the built site and receives enquiries, port 8080
```

## Before launch

Fill in `site.config.json`, then rebuild.

| Key | Effect |
|---|---|
| `phone` | 10 digits. Turns on the call and WhatsApp buttons |
| `operator` | Who runs the site. Shown in the footer and privacy policy |
| `agentReraNumber` | Shown in the footer if you are an agent |
| `privacyEmail` | Where privacy requests go |
| `ga4MeasurementId` | Google Analytics 4 ID, like `G-XXXXXXXXXX` |
| `metaPixelId` | Meta Pixel ID, digits only |
| `siteUrl` | Public address, for sharing previews and search |

Until phone, operator and privacy email are set, the page asks search engines not to list it. If Godrej Properties itself runs the site, edit the "not the official website" line in `src/landing/Footer.tsx`.

## Enquiries

Saved to `data/leads.jsonl`, one per line. This is personal data: keep the folder private, back it up, never commit it.

| Variable | Use |
|---|---|
| `LEAD_WEBHOOK_URL` | Also send each enquiry to a CRM or automation tool |
| `LEAD_DATA_DIR` | Store enquiries elsewhere |
| `PORT` | Server port |
| `VITE_LEAD_ENDPOINT` | Set at build time when hosting the pages on a static host with a separate enquiry service |

### On Cloudflare Pages

`functions/api/leads.js` receives enquiries instead of the Node server. Until this is done, the form tells visitors their enquiry was not sent.

1. In Cloudflare, create a KV namespace, for example `vanantara-leads`.
2. Open the Pages project, then Settings, then Bindings. Add a KV namespace binding named exactly `LEADS`.
3. Redeploy. Enquiries appear in the KV namespace, one entry each, named by date and time.

To send enquiries to a CRM as well, add a secret named `LEAD_WEBHOOK_URL`.

### On a Node host

Host it where Node can run and files persist, behind HTTPS. Static-only hosting cannot receive enquiries without `VITE_LEAD_ENDPOINT`. Behind a proxy, all visitors share one address, so apply rate limiting at the proxy and raise `LIMIT` in `server/leads.mjs`.

Each enquiry also records `request` (what was asked for), `source` (which button), `channel` (for example `google / cpc`, a referring website, or `direct`) and any campaign tags. Tag advert links like this:

`https://your-site/?utm_source=google&utm_medium=cpc&utm_campaign=vanantara-3bhk`

## Analytics

Nothing loads until an ID is set **and** the visitor agrees in the cookie bar, so expect counts below the number of saved enquiries. `data/leads.jsonl` is the true total.

| Action | GA4 event | Meta event |
|---|---|---|
| Enquiry received by the server | `generate_lead` | `Lead` |
| WhatsApp link pressed | `whatsapp_click` | `Contact` |
| Call link pressed | `call_click` | `Contact` |
| Form opened | `enquiry_open` | |
| Sending failed | `enquiry_error` | |
| Brochure or plan downloaded | `asset_download` | |

In GA4, mark `generate_lead` as a key event and register `cta_source`, `request` and `home` as custom dimensions. Names, phone numbers and call-back times are never sent.

## Code

| Path | Contents |
|---|---|
| `src/ds/` | Design system. See `DESIGN-SYSTEM.md` |
| `src/landing/` | Page sections |
| `src/enquiry/` | Enquiry dialog, sending, privacy policy |
| `src/content.ts` | Every project fact shown on the page |
| `src/tracking/` | Lead source, analytics, cookie choice |
| `server/` | Enquiry endpoint and production server |

Facts come from `../project-data.json`. Publish verified ones only, and refresh prices, availability and construction progress before launch.
