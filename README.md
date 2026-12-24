# Studio Vellan

A website for an interior design studio that chooses the materials first. Beside each photo lies a tray of samples, cut from that same photo. Choose one, and the light stays only on the places where the material is used.

**Concept project.** The studio is invented, its projects were never built and its photos were generated. The enquiry form sends nothing.

Built with Next.js 16 (App Router), React 19, TypeScript, plain CSS and Zod.

## Run it

You need Node.js 24 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3005. No settings are needed. `.env.example` explains the only one, `SITE_URL`.

## Check it

```bash
npm run typecheck
npm run lint
npm test
npx playwright install chromium-headless-shell
npm run test:e2e
```

- `npm test` checks the content (photo sizes, sample shapes, plans, links between stories) and the rules of the form.
- `npm run test:e2e` builds the site and tests it in a browser: every page at 360, 768 and 1440 pixels with an accessibility check, the samples by mouse, keyboard and touch, the form with and without JavaScript, 404 pages, search details and security headers.

GitHub runs all of these on every push to `main`.

## A two-minute tour

1. **Home.** Point at a sample, or tap it. The living room goes dark except for that material. Basalt and iron are dark themselves, so with those the rest of the photo turns pale (see Coastal House).
2. **Open a project** from its photo. The photo grows into the opening of the story.
3. **Read the story**: three facts, the brief, the main decision, the rooms with their samples, the list of materials, a floor plan to scale whose numbers lead back to the rooms, and the next project.
4. **Projects** has a photo view and a list view.
5. **Enquiry.** Send it with a wrong email address to see the correction, then send it properly to see the email a real studio would get.

## Decisions

- **The samples are the one bold idea.** Layout, type and motion around them stay quiet. Each sample's place is a hand-drawn shape in percent of the photo (`src/content/stories.ts`), shown through an SVG mask. There is no image processing in the browser.
- **Plain CSS.** The site has a small set of elements that repeat, so one stylesheet (`src/app/globals.css`) is shorter than utility classes would be.
- **Motion has a job.** The first photo shows once what the tray does. Photos brighten as they enter, and a project's photo opens into its story. Scrolling is never taken over, and all of this is off for people who ask for less motion.
- **The form works without JavaScript.** The same server function checks it either way. Nothing is stored or logged.
- **The Courtyard Reading Room has no story of its own.** It is one room, so it is shown on the studio page.

## Speed

Measured on this production build with a slowed connection (1.6 Mbit/s, 150 ms) and a processor four times slower, at phone size: the largest image appeared after 1.8 s on the home page and after 0.9 to 1.6 s on the other pages measured. The goal was 2.5 s. This was a local test, not a measurement of real visitors.

## Put it online

Any host that runs Next.js will do. On Vercel, import the repository and deploy it: there are no keys or databases. The live site is https://vellan.nishantdev.online, and `SITE_URL` holds that address. The form uses a server function, so a host that only serves static files is not enough.

## Known limits

- The enquiry form doesn't send email. A real studio would connect an email service in `src/lib/send-enquiry.ts` and add protection against spam.
- Photos opening into the next page need a browser with view transitions, and brightening photos need scroll-driven animations. Other browsers show the same pages without them.
- The browser tests run in Chromium only.
- **The name:** a web search in December 2026 found no studio called exactly Studio Vellan, but real practices named Velan Spaces and Velan Design Studio exist. That search is not a trademark check. Choose another name before using this for a real business.
