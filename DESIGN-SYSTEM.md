# Vanantara Design System

React, TypeScript, Vite, Tailwind CSS 4, Framer Motion, Lucide.

```
npm install
npm run dev      # living style guide at /guide.html
npm run build    # type-check and build
```

`src/ds/` is the reusable system. `src/guide/` shows it working. `src/content.ts` holds publishable project facts.

## Idea

The project's line is "Gateway to your getaway". One motion carries that: **images open from a narrow vertical slot, like a gate.** Everything around it stays still, square and quiet.

## Colour

| Token | Hex | Role |
|---|---|---|
| `charcoal` | #1D1D1B | Hero, gallery, footer, text |
| `paper` | #F8F6F1 | Default surface |
| `paper-deep` | #ECE8DF | Quiet change of pace |
| `champagne` | #C8B48C | Accent on charcoal only |
| `champagne-deep` | #75603B | Accent on light surfaces |

Set `data-surface="paper | stone | charcoal"` (or `<Section surface>`). Components then use roles: `bg-surface`, `text-fg`, `text-fg-muted`, `border-line`, `border-control`, `text-accent`, `bg-action`, `text-danger`. Never write hex values in components.

Champagne on a light surface fails contrast. Use the `accent` role, which switches automatically.

## Typography

Marcellus for display, Albert Sans for everything that must be scanned. Both are self-hosted.

| Class | Size | Use |
|---|---|---|
| `font-display text-display` | 46-116px | Hero only |
| `font-display text-title` | 34-68px | Section titles |
| `font-display text-heading` | 24-36px | Tabs, lists, sub-sections |
| `text-lead` | 18-22px | Opening copy |
| `text-body` | 16px | Reading text, controls |
| `text-small` | 14px | Captions, legal. The minimum |

Sentence case. No all-caps labels, no small line above headings, no decorative numbering. Marcellus has one weight, so never apply bold. It has no ₹ sign, so set prices in Albert Sans. Many popular fonts also lack ₹; check before changing the typeface.

## Layout

- 12 columns from 1024px; maximum width 90rem.
- `px-gutter` 20-88px, `py-section` 80-176px, `mb-group` 40-80px.
- Breakpoints: 640, 768, 1024px. Designed from 320px.
- Square corners and no shadows. Radius and shadow utilities are removed from the theme.
- Separate with space first, a hairline second, a surface change third. Avoid cards.

## Motion

| Token | Value | Use |
|---|---|---|
| `ease.gate` | .76, 0, .18, 1 | Apertures, gallery |
| `ease.settle` | .22, .8, .24, 1 | Everything else |
| Hover | 200ms | Colour only |
| `RisingText` | 800ms, 55ms between words | Section headings. Words rise from a mask |
| `Reveal` | 600ms, 16px | Once per text group |
| `RevealRows` | 80ms between rows | Lists of facts or prices |
| `Aperture` | 1,100ms | Images and plans, once each |
| `Parallax` | 6% each way | Large photography, on wide screens with a mouse only |
| `Swap` | 400ms | Content changed by tabs. Old content leaves at once |
| Gallery | 900ms | New view opens, old view drifts away |
| Hero | 1,500ms gate, 2,200ms settle | Once per load |

Rules:

- Animate transforms, opacity and `clip-path` only. The two exceptions are small: button fills and FAQ height.
- Never animate the enquiry form, prices once shown, or anything a visitor must wait for.
- Nothing loops, bounces, counts up or plays by itself.
- Scrolling is the browser's own. Do not add a scroll library: it slows phones and breaks keyboard scrolling.
- Everything is off under reduced motion, including parallax.
- Wrap each entry point in `MotionRoot` and import `framer-motion/m`, never `motion`, so the full library is not bundled.

## Components

| Component | Purpose |
|---|---|
| `SiteHeader` | Clear over the hero, solid after 24px. Full-screen menu below 1024px |
| `Hero` | Full-screen opening. RERA number and impression notice built in |
| `Section`, `SectionHeader` | Surface, spacing and title layout |
| `Button`, `ButtonLink`, `IconButton` | `solid`, `outline`, `text`. One solid button per view |
| `FactList` | Label and value rows. Use instead of icon cards |
| `Picture` | Image with caption; impression notice on by default |
| `Gallery` | Drag, arrow keys, buttons, index, full screen |
| `FloorPlans` | Tabs, plan, areas, room sizes, enlarge |
| `EnquiryForm` | Validation, sending, failure and success states |
| `Dialog` | Full-screen native dialog |
| `LegalFooter` | RERA details and a required `operator` |

Icons: Lucide at 1.25 stroke, for controls only.

## Photography

- `grade` slightly desaturates renders so they look like one shoot. Never use it on plans or maps.
- The hero scrim is the only gradient allowed.
- Every render shows "Artist's impression. Not an actual site image."
- Hero source: at least 2400px wide. The current file is 1917px.

## Content rules

- Publish only facts marked verified in `../project-data.json`. Do not import that file into the site; it contains unverified prices and internal notes that would become public.
- RERA carpet area leads. Never show saleable area alone.
- Say "RERA proposed completion date", not "possession by".
- Set urgency only with a dated availability figure.

## Needed before the landing page goes live

1. Full 10-digit phone number
2. Site operator, authorisation and agent RERA number
3. Current homes for sale and prices
4. Consent, privacy and disclaimer wording
5. Where enquiries should be sent
6. Licensed logo files and clean, larger images. Two current renders carry small generator marks in a corner
