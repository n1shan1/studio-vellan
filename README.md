# Studio Vellan — Interior Designer Website (Concept Project)

A calm, image-led interior architecture portfolio built with Next.js (App Router), strict TypeScript, Tailwind CSS, Zod, and pure CSS scroll-driven animations.

> **Concept Notice:** Studio Vellan is a fictional concept studio. Every project story uses generated architectural imagery and simulated enquiry submission (no real emails are sent). Note that real practices named *Velan Spaces* and *Velan Design Studio* exist; rename before any real-world publication.

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Production Check

```bash
npm run lint
npx tsc --noEmit
npm test
npm run build
npm start
```

## Demo Steps

1. **Home (`/`)**: Editorial spread hero pairing display typography (`Cormorant Garamond`) with the lead living-room study, followed by four selected works in an asymmetric grid with scroll-driven aperture reveals and depth drift.
2. **Project Index (`/projects`)**: Switch between **Image view** and **List view** (uses `document.startViewTransition()` when supported and `prefers-reduced-motion: no-preference`).
3. **Project Stories (`/projects/compact-city-apartment`, `/projects/coastal-house`, `/projects/small-cafe`)**: Each story follows a 7-part structure: opening image + 3 facts, brief, main design decision, room-by-room captions paired with tactile material swatches, consolidated material palette, schematic SVG floor plan, and next-project link.
4. **Studio (`/studio`) & Services (`/services`)**: Practice ethos and 4-stage architectural process.
5. **Enquiry (`/enquiry`)**: Zod-validated enquiry form with accessible error states and simulated concept confirmation.

## Decisions

- **Pure CSS Scroll-Driven Animations**: Uses `animation-timeline: scroll()` and `animation-timeline: view()` on compositor-only properties (`transform`, `opacity`, `clip-path`), gated behind `@media (prefers-reduced-motion: no-preference)` and `@supports` so unsupported browsers and reduced-motion users see crisp static layouts with zero JS overhead.
- **Typography & Palette**: Limewash white (`#F4F1EA`), near-black (`#181816`), olive (`#5D6352` / `#464C3D`), and muted clay (`#B88B74` / `#8C5A42`) with `Cormorant Garamond` display and `Plus Jakarta Sans` body text.
- **Hosting**: Compatible with any Node.js or static-capable Next.js host (such as Vercel or Cloudflare Pages).

## Known Limits

- No backend database or real email delivery; `/enquiry` validates with Zod and displays a simulated confirmation.
- `next.config.ts` sets `experimental.turbopackPluginRuntimeStrategy: "forceWorkerThreads"` for sandboxed build compatibility.
- Cross-document `@view-transition` and CSS `animation-timeline: view()` animate in Chromium/Safari browsers that support them and gracefully fall back to static states elsewhere.
