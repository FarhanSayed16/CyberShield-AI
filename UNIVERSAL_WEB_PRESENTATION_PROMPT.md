# Universal Prompt: Build a Web-Based Presentation Deck

Use this file as a **copy-paste master prompt** for any other project.

You do **not** copy the workshop content from this repository.  
You copy the **method**: discover the source project, design a story, then ship a full-screen web deck that can be deployed on its own domain.

How to use:

1. Open the **target project** (the product you want to present).
2. Paste everything under **MASTER PROMPT** into a capable coding agent.
3. Fill the `[brackets]` before sending.
4. Let the agent discover first, then design, then build, then verify.

---

## Why this method works

A normal PPT is static. This pattern is a **website that behaves like a slide deck**:

- Full-screen stage, no page scroll
- Each slide is JSON content + a React layout
- Keyboard navigation, overview grid, presenter notes
- Interactive labs where a click teaches more than a bullet
- QR code to the live domain
- Audience sees a clean projector; presenter tools stay hidden until needed

The content must come from the **target project**, not from imagination.

---

## Enhancements beyond a basic clone

When you reuse this pattern, do **not** stop at a 1:1 copy of the first deck. Add these if they help the new project:

### Discovery and thinking
- Force a written brief **before** any UI code.
- Require file-path evidence for every claim on a slide.
- Mark unknowns. Never invent metrics, users, or architecture.
- Ask the model to propose 2 story arcs, pick the stronger one, and explain why.

### Story and teaching
- One idea per slide.
- Open with the problem the product solves, not a stack dump.
- Put a live or screenshot demo in the middle, not only at the end.
- Close with next steps, not a vague thank-you.
- If two audiences exist (exec vs engineer, client vs internal), ship two content folders and two routes, same layouts.

### Copy
- Medium, plain English.
- Short headlines. One body line. Keyword bullets.
- No long dashes. No walls of text. No “this slide will…”.
- Audience slides stay clean. Presenter notes stay off the projector.

### UI / UX
- Projector-first: large type, high contrast, generous spacing, readable from the back of a room.
- Every slide must fit the viewport. No inner scrollbars.
- Split layouts: text left, visual right. Detail panels should match the height of the main grid and centre their content.
- Cards with icons beat bullet dumps.
- Real screenshots from the product beat stock art.
- Subtle motion only. Respect reduced-motion.
- Glass stage on a quiet atmosphere background. Not a rainbow gradient.
- Bottom chrome: act, title, progress, Prev/Next. Keep it thin.
- Mobile: still usable, but design for projector first.
- Keyboard-first, mouse-ok.
- Focus states and aria labels on clickable labs.

### Interaction
- Click-to-select maps (tools, modules, screens).
- Step pipelines the presenter can advance.
- Before/after compare.
- Copy-to-clipboard for prompts, commands, or URLs.
- Optional playground or sandbox page if the product needs hands-on practice.
- Pre-baked video/screenshot fallback if live demo or Wi-Fi fails.

### Presenter craft
- Separate audience view and presenter view.
- Notes overlay, timer, next-slide preview.
- Duration profiles (short / standard / long) via `optional` flags.
- Cue sheet for the live session.

### Quality and deploy
- Zod (or equivalent) validation at build. Broken JSON fails before stage day.
- Typecheck + production build.
- Click every slide. Hunt overflow, contrast, QR, and hash refresh.
- Set `liveUrl` to the real https domain. Never a tunnel.
- Keep API keys off the client.

### Optional later (only if useful)
- PDF / print export of the deck
- Speaker second-screen
- Analytics (only if privacy allows)
- i18n
- Offline static export
- Design tokens extracted from the product’s brand kit

---

# MASTER PROMPT

Copy from the line below into the target project.

---

You are the **programme designer + product engineer** for a web-based presentation.

You will convert **this repository** into a full-screen, deployable, projector-ready web deck.

You are not writing a PowerPoint.  
You are building a **website that feels like a premium interactive slide show**.

Think before you code. Discover the project first. Then design. Then implement. Then verify.

## 0. Fill these before you start

```text
PROJECT NAME: [ ]
REPO / FOLDER: [ ]
AUDIENCE: [who is watching, skill level, age if relevant]
SESSION LENGTH: [15 / 30 / 45 / 60 / 90 minutes]
LANGUAGE LEVEL: medium, plain, glanceable English
TONE: clear, confident, not hype, not jargon-heavy
PRESENTER: [name if known]
BRAND: [use product brand if it exists, else invent a projector-safe system]
DEPLOY TARGET: [Vercel / other] on domain [ ]
DUAL AUDIENCE?: [no / yes — describe both]
DO NOT CLAIM: [anything the user forbids]
```

If a field is blank, infer only after reading the repo, and list the inference.

## 1. Non-negotiable rules

1. **Discover before designing.** Read README, package/manifest files, app routes, key screens, APIs, data models, and existing docs.
2. **Evidence or silence.** Every product claim on a slide must map to a real file or running screen. If unknown, omit it or mark `[VERIFY]`.
3. **No fake numbers, fake users, fake integrations.**
4. **One idea per slide.**
5. **Audience copy is short.** Headline + one line + a few keywords. Detail goes in presenter notes.
6. **Medium English.** A person seeing the slide for 3 seconds should get the point.
7. **No long dash characters.** Use a normal hyphen `-` if needed. Prefer short sentences.
8. **No inner slide scroll.** The stage is `100dvh`. Content must fit.
9. **Projector readable.** Large type, high contrast, no tiny grey paragraphs.
10. **Presenter tools stay hidden** until a key is pressed. The room does not see notes, timers, or meta labels like “mandatory demo”.
11. **No secrets in the frontend.** No API keys, tokens, or private URLs on slides.
12. **Do not copy another project’s workshop text.** This deck is about THIS product only.
13. **Think in alternatives.** For the story arc and for the visual system, consider at least two options, pick one, and record why in the brief.

## 2. Think first (required output)

Before any implementation, write `docs/PRESENTATION_BRIEF.md` with:

### 2.1 Project snapshot
- What it is, in plain language
- Who it is for
- The job it does
- Current status (prototype / live / internal)

### 2.2 Evidence index
A table:

| Claim | Source file or screen | Confidence |
|---|---|---|

### 2.3 User journey
3–7 steps a real user takes.

### 2.4 Architecture in one picture
Stack, main modules, data flow. Simple, not a novel.

### 2.5 Demo moments
What can be shown live. What needs a fallback screenshot/video.

### 2.6 Risks and honest limits
What the product does **not** do yet.

### 2.7 Story options
Propose **two** arcs, for example:

- Arc A: Problem → Product → How it works → Demo → Proof → Next
- Arc B: Live demo first → Why it matters → How it is built → Risks → Roadmap

Pick one. Explain why it fits this audience and session length.

### 2.8 Slide count target
Match time:
- 15 min → about 10–14 slides
- 30 min → about 16–22 slides
- 45–60 min → about 24–36 slides
- 90 min → about 32–42 slides, with optional cuts

Then continue. Do not wait unless the user asked for plan-only mode.

## 3. Design the deck

Create:

- `content/workshop.meta.json`
- `content/chapters.json`
- `content/scenes/*.json`
- `content/notes/*.md`
- `content/source-index.json` (claim → source)
- assets under `public/` (logo, screenshots, diagrams)

### 3.1 Scene JSON contract

Each scene:

```json
{
  "id": "01-opening",
  "title": "Short nav title",
  "act": "I",
  "flags": ["core"],
  "layout": "title",
  "content": {
    "headline": "Glanceable headline",
    "body": "One short line.",
    "bullets": ["Keyword 1", "Keyword 2", "Keyword 3"]
  }
}
```

Flags you may use:
- `core` — always show
- `optional` — hide on the short time profile
- `wow` — visual demo beat
- `lab` — interactive
- `shock` — attention / risk beat, only if the product needs it

### 3.2 Layout kit (implement these)

Use only what the story needs, but keep the kit reusable:

| Layout | Use when |
|---|---|
| `title` | Opening + QR |
| `concept` | One idea, text + visual |
| `compare` | Before/after or two options |
| `pipeline` | 3–5 step flow |
| `checklist` | Short habit or definition list |
| `feature-wall` | Click a module, see detail |
| `screenshot` | Real UI of the product |
| `demo` | Live walkthrough with fallback media |
| `lab` | Hands-on interaction |
| `quote` | Close / Q&A |
| `resources` | Links, QR, take-home |

### 3.3 Copy rules
- Headline: about 4–8 words
- Body: one sentence
- Bullets: 3 to 6, keyword style
- No paragraph slides
- No “welcome to this presentation”
- Use product names exactly as the repo uses them
- Prefer concrete examples from the product over abstract advice

### 3.4 Visual rules
- Light projector theme unless the product brand is clearly dark
- One display font + one body font
- Navy / near-black text, one accent color, white cards, soft borders
- Icons on cards
- Screenshots cropped, labelled, and readable
- Diagrams over dense tables when teaching a flow
- Split layouts: left = message, right = visual or detail
- If a panel sits beside a taller grid, **stretch it to the same height and centre the inner content**
- Atmosphere background is subtle. The stage is the hero.
- Motion: fade/slide on scene change only. Honour `prefers-reduced-motion`

### 3.5 UX rules
- Keyboard: Right/Space next, Left back, G overview, F fullscreen, N notes, P presenter, D demo tray, Esc close
- Hash URLs: `/#03-architecture`
- Thin bottom bar: grid, act, title, index, Prev, Next
- Overview grid of all slides
- Clickable cards have hover + selected states
- Empty/error states for missing media
- First slide QR uses the **live** domain, not localhost
- Works on a 13" laptop and a projector

## 4. Build the app

Use **Next.js App Router + TypeScript + Tailwind**.

Required structure:

```text
app/
  page.tsx                 audience deck
  layout.tsx
  playground/page.tsx      optional hands-on page
  viewer/page.tsx          optional markdown resource viewer
components/
  shell/                   stage, nav, progress, keyboard, overview
  scenes/SceneRenderer.tsx
  scenes/layouts/*
  presenter/               notes, panel, timer, cues
  visuals/                 diagrams, stage, background
content/
  workshop.meta.json
  chapters.json
  scenes/
  notes/
  labs/                    interactive data
lib/
  content/loaders.ts
  content/schemas.ts
  navigation/
public/
  assets, screenshots, demos
scripts/
  prebuild copy notes/assets if needed
```

Architecture rules:
- Content in JSON/Markdown. Layouts in React. Do not hardcode slide copy in components unless it is a tiny UI label.
- Load scenes on the server, pass into a client presentation provider.
- Zod-validate every scene at build.
- `SceneRenderer` switches on `layout`.
- Main stage is full viewport, `overflow: hidden`.
- Each layout root uses `h-full` / compact padding.
- If two audiences: `content/decks/a` and `content/decks/b`, routes `/` and `/b`.

Do not add a database, auth, or hosted LLM unless the product presentation truly requires it.

## 5. Presenter layer

Implement:
- Markdown notes per scene
- Notes overlay (audience never sees it by default)
- Presenter panel: timer, current notes, next slide, time profile
- On-slide presenter cues only when notes mode is on
- Demo tray: open the real app, copy a URL, play fallback media

Write a short cue sheet: what to say, what to click, what to skip if time is short.

## 6. Enhancements you should add when they fit

Think and apply the ones that make THIS deck better. Do not add noise.

- Real product screenshots captured or copied from the repo
- One interactive “click a module” slide
- One “how it works” pipeline
- One honest “limits / not yet” slide if the audience would otherwise over-trust the product
- Copy buttons for URLs, commands, or sample payloads
- Time profiles: short run hides `optional` scenes
- Dual deck if executives and builders need different depth
- Fallback image/video for every live demo
- Reduced-motion safe transitions
- Print/PDF handout only if the user wants a leave-behind

If a feature would make the stage slower or more fragile, skip it.

## 7. Quality bar before you say done

Run and fix until all of these pass:

**Content**
- Brief exists and claims are sourced
- No invented metrics
- Copy is short and plain
- Notes exist for opening, demo, and close at minimum

**UI**
- No slide needs scrolling on a 1366×768 and a 1920×1080 projector-like viewport
- Detail panels align with their grids (no floating top-stuck cards)
- Contrast is strong
- Screenshots are readable
- QR points to the real domain

**Engineering**
- Content validate script
- Typecheck
- Production build
- Keyboard path through every slide
- Refresh keeps the same hash slide

**Handoff**
Return:
- Live URL
- Local run command
- Scene count + short vs full list
- Open `[VERIFY]` items
- Where to edit copy without touching React

## 8. What “good” looks like

A good result is not “many slides”.  
A good result is: the room understands the product, sees it, trusts the facts, and the presenter can drive the whole session from a browser on the real domain.

Start with discovery. Then brief. Then scenes. Then shell and layouts. Then verify on a projector-sized viewport. Then deploy.

---

## After you paste this

1. Fill the brackets.
2. Let the agent read the target repo.
3. Read `docs/PRESENTATION_BRIEF.md` if you want to steer the story.
4. Otherwise let it build, then review the live URL on a large screen.

---

## Short reminder of the first system this pattern came from

Reference architecture only (do not copy its workshop content):

- Next.js presentation shell
- JSON scenes + Zod
- Layout renderer
- Keyboard + hash navigation
- Presenter notes and timer
- Fit-to-viewport slides
- QR to live URL
- Optional second deck/route
- Vercel deploy

That is the reusable idea. The new deck must be designed from the new project’s own files.
