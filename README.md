# yohannes-portfolio

Portfolio of **Yohannes Merga**, backend-focused full-stack engineer, laid out as an
engineering drawing: title block, two architecture figures, a measured-outcomes table, a build
log, and a specification table.

Positioning is Node-first. Express and NestJS are stated as the default choice, Python is
stated as the tool for AI pipelines and workers, and PHP is stated for what it actually was:
keeping a legacy core working while new services landed.

## Stack, and why

| Choice | Reason |
|---|---|
| **Next.js 16, App Router** | Every route prerenders to static HTML at build time. Vercel serves it from the edge cache, so time to first byte is a cache lookup. It is also the framework most Node job specs ask for. |
| **TypeScript, strict** | `strict` plus `noUncheckedIndexedAccess`. All content is typed, so a malformed diagram or spec row fails the build rather than the page. |
| **Tailwind CSS v4** | Design tokens live in `@theme` in one file. Ships 5.6 KB gzipped of CSS for the whole page. |
| **`next/font`** | Inter and JetBrains Mono are downloaded at build time and served from this origin. No request ever leaves for a font host, and there is no render-blocking third-party CSS. |
| **No client components** | Nothing on the page has state, so no component is marked `"use client"`. |

### Measured page weight

From a production build, gzipped:

| Asset | Size |
|---|---|
| HTML (the whole page, content included) | 25.3 KB |
| CSS | 5.6 KB |
| Fonts (2 preloaded woff2 subsets) | ~40 KB |
| Framework JS | ~168 KB |

The HTML is self-contained, so the page paints completely before any JavaScript runs. That
framework JS is React plus the Next router; it hydrates a page that has nothing to hydrate.

**If you want that to be 0 KB**, the same markup ports to Astro almost unchanged, since no
component uses hooks or state. That is the honest choice for a page with no interactivity, at
the cost of Next.js no longer being visible in the repo. Your call which signal matters more
for the roles you are chasing.

## Running it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build, all routes static
npm start          # serve the production build
npm run typecheck  # tsc --noEmit
```

## Deploying to Vercel

The repo needs no Vercel configuration. Push it to GitHub, then:

```bash
npx vercel        # preview deploy
npx vercel --prod # production deploy
```

Or import the repo at [vercel.com/new](https://vercel.com/new); Next.js is detected
automatically.

**Set one environment variable** so canonical URLs, `robots.txt`, `sitemap.xml` and Open Graph
tags point at the real domain:

```
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

Without it the code falls back to `https://yohannes-merga.vercel.app`.

## Editing the content

No copy is hardcoded in components. Everything lives in `content/`:

| File | Holds |
|---|---|
| `content/profile.ts` | Name, role, the stack line under the title, the highlighted lede, summary paragraph, the facts panel, education, contact links, sheet and revision numbers. |
| `content/experience.ts` | The six roles in the build log, each with its summary, outcomes and technology chips. Also `measuredOutcomes`, which drives TAB. 1. |
| `content/skills.ts` | The specification table. Row order is the message, so it is deliberate: Node first. Wrap an item in `d("...")` to underline it as a daily driver. |
| `content/diagrams.ts` | Both architecture figures, as data. Boxes, zones, flows, annotations and the legend. |

### Editing a diagram

Coordinates are in the figure's own `viewBox` space (1030 units wide). The renderer in
`components/ArchDiagram.tsx` draws whatever the data says, so you never touch SVG markup.

- `emphasis: true` gives a box the blue hatched fill, for the box the figure is really about.
- `muted: true` is supporting infrastructure. A muted box with no `lines` renders as a
  single-line bar, like the Redis and RabbitMQ rows.
- `runtime: "node" | "py" | "php"` adds the small runtime badge in the box corner.
- `kind: "async"` dashes a flow; `accent: true` draws it blue as an inbound request.

**Watch the text width.** Nothing clips text for you. JetBrains Mono advances about 0.6em per
character, so a 9.5px line fits roughly `(boxWidth - 28) / 5.7` characters. If a label runs
past its box, shorten it or widen the box.

### One thing to check before you publish

The runtime badges reflect what the CVs state. Two are my reading rather than something the CV
spells out:

- **FIG. 1, `API gateway / BFF` tagged `node`.** The CV says the Mereb platform used "expressjs
  and async FastAPI-based microservices". Express fronting the platform is the most likely
  arrangement, but if Express actually owned different services, move the badge.
- **FIG. 1, `sandbox scheduler` tagged `node`.** The CV describes a "scheduler-backed async
  service" without naming its runtime.

Everything else, including all of FIG. 2 being Python over a legacy PHP core, comes straight
from the CV.

## Accessibility and print

- Every figure is an `<svg role="img">` with a `<title>` and `<desc>`, so the drawings are
  announced rather than skipped.
- Skip link, visible focus rings, and semantic `section` and heading structure throughout.
- `prefers-reduced-motion` is respected.
- Wide drawings scroll inside their own frame, so the page body never scrolls sideways.
- `Ctrl/Cmd+P` prints as a clean drawing: the paper grid and buttons drop out, links print
  their URLs, and sections avoid breaking across pages.

## Layout

```
app/          layout (fonts, metadata, JSON-LD), page, globals.css, robots, sitemap
components/   TitleBlock, Hero, SectionHead, ArchDiagram, OutcomeTable, BuildLog,
              SpecTable, SiteFooter, Icons
content/      profile, experience, skills, diagrams
public/cv/    yohannes-merga-cv.pdf, served by the download button
```
