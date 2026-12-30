# CyberSentinel presentation code map

This file is a reading guide for the deck only. The product app is separate.

| What | Where |
|---|---|
| Deck source | `d:\CyberShield AI\presentation` |
| Live deck | https://cybersentinel-presentation.vercel.app |
| Live product | https://cybersentinel-d7z3.onrender.com |
| Product code, not the deck | `frontend/`, `backend/`, `extension/` |

Open the `presentation` folder. Do not read `.next/`, `node_modules/`, or `.vercel/`. Those are build output, packages, and deploy metadata.

The deck is a Next.js 15 app. It does not call the product API. Slide copy lives in JSON. Slide layout lives in React. Speaker notes live in Markdown.

## Start here

Read these files in this order:

1. `presentation/README.md`
2. `presentation/docs/PRESENTATION_BRIEF.md`
3. `presentation/docs/CUE_SHEET.md`
4. `presentation/app/page.tsx`
5. `presentation/lib/content/loaders.ts`
6. `presentation/lib/content/schemas.ts`
7. `presentation/components/shell/DeckApp.tsx`
8. `presentation/components/scenes/SceneRenderer.tsx`
9. `presentation/components/scenes/layouts.tsx`
10. `presentation/components/visuals/diagrams.tsx`
11. `presentation/app/globals.css`
12. `presentation/content/scenes/*.json`
13. `presentation/content/notes/*.md`

## How a slide is built

```text
content/scenes/*.json
        |
        v
lib/content/loaders.ts  ->  lib/content/schemas.ts
        |
        v
app/page.tsx
        |
        v
components/shell/DeckApp.tsx     header, footer, keys, hash URL, grid, notes
        |
        v
components/scenes/SceneRenderer.tsx
        |
        +-- layout name from JSON
        |
        v
components/scenes/layouts.tsx
        |
        +-- diagrams from components/visuals/diagrams.tsx
        +-- QR from components/visuals/QrMark.tsx
        +-- icons from components/visuals/icons.tsx
```

`DeckApp` filters scenes:

- `standard` and `short` hide any scene whose flags include `optional`
- `long` shows all 27 scenes
- Standard room uses 23 core slides

## Folder map

```text
presentation/
  app/
    layout.tsx              fonts, page title, global CSS
    page.tsx                loads the deck and renders DeckApp
    globals.css             colors, wide slide frame, motion, fit rules
  components/
    shell/DeckApp.tsx       presenter chrome and keyboard controls
    scenes/SceneRenderer.tsx  chooses a layout from the JSON
    scenes/layouts.tsx      one React layout per slide type
    visuals/diagrams.tsx    charts, flows, illustrated boards
    visuals/icons.tsx       line icons
    visuals/QrMark.tsx      QR image from a URL
  content/
    workshop.meta.json      product URL, deck URL, demo video URL
    chapters.json           chapter pills and scene order
    source-index.json       which product docs back each slide
    scenes/*.json           on-slide copy
    notes/*.md              speaker notes, not shown unless N is pressed
  lib/content/
    loaders.ts              reads JSON and notes from disk
    schemas.ts              Zod shape for scenes, chapters, meta
  public/
    logo.png                brand mark
    screenshots/*.png       old product captures, currently unused by layouts
  scripts/validate-content.mjs
  docs/
    PRESENTATION_BRIEF.md   facts, limits, story
    CUE_SHEET.md            30-minute talk track
    CODE_MAP.md             this file
  package.json
  vercel.json
  next.config.ts
  tsconfig.json
```

## What to edit for each kind of change

| Goal | Edit these files |
|---|---|
| Change a headline, bullet, or card | `content/scenes/<slide-id>.json` |
| Change what the presenter says | `content/notes/<slide-id>.md` |
| Change chapter names or order | `content/chapters.json` |
| Add the demo video | `content/workshop.meta.json` field `demoVideoUrl` |
| Change slide width, colors, or fit | `app/globals.css` class `.slide-frame` |
| Change header, footer, keys, grid | `components/shell/DeckApp.tsx` |
| Change how a layout looks | `components/scenes/layouts.tsx` |
| Change a chart, flow, or illustration | `components/visuals/diagrams.tsx` |
| Add a new slide | new JSON in `content/scenes/`, matching note, and an entry in `chapters.json` |
| Change allowed JSON fields | `lib/content/schemas.ts` and `scripts/validate-content.mjs` |

After a copy change, run `npm run validate` or `npm run build` from `presentation`. The build fails if a scene is missing `id`, `title`, `act`, `layout`, or `headline`.

## Slide JSON shape

Every file in `content/scenes/` follows `lib/content/schemas.ts`.

Required:

- `id`
- `title`
- `act`
- `flags`
- `layout`
- `content.headline`

Optional content fields:

- `kicker`, `body`, `bullets`
- `leftTitle`, `leftItems`, `rightTitle`, `rightItems`
- `steps` as `{ title, body }`
- `cards` as `{ id, title, body, detail? }`
- `quote`, `caption`, `image`, `imageAlt`, `links`

Flags:

- `core` is in the standard 23-slide room
- `optional` is hidden unless the presenter switches to the long profile
- `wow`, `lab`, and `shock` are labels only

## Layout names

`SceneRenderer.tsx` maps JSON `layout` to a component in `layouts.tsx`.

| Layout | Component | Used by |
|---|---|---|
| `title` | `TitleLayout` | opening slide |
| `concept` | `ConceptLayout` | leak, offer, optional concept slides |
| `compare` | `CompareLayout` | gap, two jobs, policy |
| `pipeline` | `PipelineLayout` | journey, architecture, guard flow, threat pipeline |
| `checklist` | `ChecklistLayout` | audience, explainability, detection, roles, limits, quotas |
| `feature-wall` | `FeatureWallLayout` | console map, extension map |
| `screenshot` | `ScreenshotLayout` | AI overview, live scan, extension proof |
| `video` | `VideoLayout` | system demo |
| `resources` | `ResourcesLayout` | product and deck QR |
| `quote` | `QuoteLayout` | team and Q&A |

Some scene ids have a custom branch inside a shared layout:

| Scene id | Custom visual |
|---|---|
| `02-the-leak` | `LeakFlow` |
| `20-offer` | `OfferCards` with published seat bars |
| `11-policy` | `PolicyModes` Observe / Warn / Block |
| `09-architecture` | `ArchitectureMap` |
| `13-explainability` | `ExplainCard` |
| `18-roles-privacy` | `RetentionBoard` with 90 days |
| `15-ai-overview`, `16-live-scan`, `17-extension` | `ProofBoard` |
| `21-video` | YouTube/Vimeo/Drive embed, or `WalkthroughBoard` if `demoVideoUrl` is empty |

## Current slides

Standard profile, 23 slides:

| # | Scene id | File | Layout | Headline |
|---|---|---|---|---|
| 01 | `01-title` | `content/scenes/01-title.json` | title | Explainable defense for AI work |
| 02 | `02-the-leak` | `content/scenes/02-the-leak.json` | concept | Company data already leaves in prompts |
| 03 | `03-the-gap` | `content/scenes/03-the-gap.json` | compare | A yes or no verdict is not enough |
| 04 | `04-who-it-is-for` | `content/scenes/04-who-it-is-for.json` | checklist | Built for growing product teams |
| 05 | `05-two-jobs` | `content/scenes/05-two-jobs.json` | compare | One product, two jobs |
| 06 | `06-user-journey` | `content/scenes/06-user-journey.json` | pipeline | From signup to a reviewed prompt |
| 07 | `07-console-map` | `content/scenes/07-console-map.json` | feature-wall | Four console jobs |
| 08 | `08-extension-map` | `content/scenes/08-extension-map.json` | feature-wall | The extension sits on the page |
| 09 | `09-architecture` | `content/scenes/09-architecture.json` | pipeline | One API behind both surfaces |
| 10 | `10-guard-flow` | `content/scenes/10-guard-flow.json` | pipeline | A prompt becomes a reviewable event |
| 11 | `11-policy` | `content/scenes/11-policy.json` | compare | Start in observe, tighten later |
| 12 | `12-threat-pipeline` | `content/scenes/12-threat-pipeline.json` | pipeline | Three tiers, Gemini explains |
| 13 | `13-explainability` | `content/scenes/13-explainability.json` | checklist | Every scan returns the same contract |
| 14 | `14-what-we-detect` | `content/scenes/14-what-we-detect.json` | checklist | Four checks, one console |
| 15 | `15-ai-overview` | `content/scenes/15-ai-overview.json` | screenshot | Admins see AI use in one view |
| 16 | `16-live-scan` | `content/scenes/16-live-scan.json` | screenshot | A scan shows why it is risky |
| 17 | `17-extension` | `content/scenes/17-extension.json` | screenshot | Checks stay on the page |
| 18 | `18-roles-privacy` | `content/scenes/18-roles-privacy.json` | checklist | Access follows the role |
| 19 | `19-limits` | `content/scenes/19-limits.json` | checklist | What this release does not do |
| 20 | `20-offer` | `content/scenes/20-offer.json` | concept | Trial first, then Starter |
| 21 | `21-video` | `content/scenes/21-video.json` | video | Full system walkthrough |
| 22 | `22-live-qr` | `content/scenes/22-live-qr.json` | resources | Scan, open, or copy the links |
| 23 | `23-team` | `content/scenes/23-team.json` | quote | Questions |

Optional long-profile slides, hidden in the standard room:

| Scene id | File | Layout | Headline |
|---|---|---|---|
| `20b-billing` | `content/scenes/20b-billing.json` | checklist | Plans also set daily quotas |
| `20c-admin-verify` | `content/scenes/20c-admin-verify.json` | concept | Admins can prove the pipes |
| `20d-custom-rules` | `content/scenes/20d-custom-rules.json` | concept | Orgs can add their own rules |
| `20e-live-feed` | `content/scenes/20e-live-feed.json` | concept | The console can update live |

Each scene id also has a matching speaker note, for example `content/notes/01-title.md`.

## Visual pieces in `diagrams.tsx`

| Export | What it draws |
|---|---|
| `TitleStory` | Opening illustration: employee, prompt, result |
| `LeakFlow` | Employee pastes, public AI receives it, no company record |
| `ArchitectureMap` | Extension, console, FastAPI, MongoDB, Gemini |
| `ExplainCard` | Risk score, threat level, indicators, recommended actions |
| `FlowBoard` | Journey, guard flow, and pipeline steps |
| `OfferCards` | Trial and Starter, plus seat-cap bars |
| `PolicyModes` | Observe, Warn, Block |
| `RetentionBoard` | Admin, manager, employee, 90-day retention |
| `ProofBoard` | Illustrated console, scan, or browser board |
| `WalkthroughBoard` | Console, scan, extension demo steps |
| `PointGrid` | Icon tiles for short bullet slides |
| `PillarRow` | See the prompt, score the risk, explain the next step |

The illustrations are SVG boards in `diagrams.tsx`. They are not product screenshots.

## Screen fit and chrome

- Slide size: `app/globals.css`, `.slide-frame`
- Current size: `width: calc(100vw - 20px)` and `height: calc(100dvh - 88px)`
- Tablet override is in the same file under `@media (max-width: 980px)`
- Page cannot scroll: `html, body { overflow: hidden; }`
- Hash URLs: `/#01-title`, `/#20-offer`, and so on
- Keys: Right or Space next, Left back, G grid, F fullscreen, N notes, P presenter, D demo tray, Esc close

## Facts the deck is allowed to show

Use `docs/PRESENTATION_BRIEF.md` before adding numbers. Allowed published facts include:

- Trial: 14 days, up to 5 people
- Starter: Rs 4,999 or $149 per month, up to 10 people
- Default retention: 90 days
- Policy: Observe, Warn, Block
- Explainability fields: risk score, threat level, indicators, recommended actions
- Production pipeline: Gemini-only
- Limits: no video analysis, Chrome Web Store not live, invites copied not emailed, no SSO or SIEM yet

Do not invent usage charts, customer counts, detection-accuracy percentages, or scores.

`public/screenshots/` still contains older product captures. Current layouts do not render them. Add screenshots to slides only if they are shared for that purpose.

## Run and deploy

From `d:\CyberShield AI\presentation`:

```bash
npm install
npm run dev
```

Local preview: http://localhost:3100

```bash
npm run build
npx vercel --prod --yes
```

Vercel project name: `cybersentinel-presentation`

`demoVideoUrl` in `content/workshop.meta.json` is still empty. Until a URL is added, slide 21 shows the three-step walkthrough board.

## Prompt for another coding tool

Read only `d:\CyberShield AI\presentation`. Ignore `.next`, `node_modules`, and `.vercel`. Start with `docs/CODE_MAP.md`, then the files listed under Start here. Slide copy is in `content/scenes`. Visual layout is in `components/scenes/layouts.tsx` and `components/visuals/diagrams.tsx`. Do not edit product code in `frontend`, `backend`, or `extension` unless a product fact must be checked. Do not invent metrics. Keep slides fitted to the screen with no page scroll.
