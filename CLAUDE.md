# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Iro is a static marketing website and interactive quiz for an AI learning app ("The Duolingo for AI"). It consists of static HTML files with inline CSS and vanilla JavaScript, ready to deploy to any static host.

## Development

There are no build, test, or lint commands. To develop locally, serve the files with any static HTTP server (e.g., `npx serve .` or `python -m http.server`). Keep the `assets/` folder alongside the HTML files.

## Architecture

**Pages:**
- `index.html` — Landing page, redesigned for Iro 4.0 as "a world, not a SaaS page". Section order: hero (`#top`, the
  painted academy with Iro beside the phone) → reviews (`#proof`) → How it works (`#how`: learn / practice / progress) →
  the academy (`#world`: the app's Train map, buildings switch panels) → AI tools (`#tools`: path cover tiles) → Inside
  the app (`#showcase`, the 8-screen tour) → Operator build (`#skills`) → rank quiz (`#rank-quiz`) → pricing → FAQ →
  final CTA. CTA attribution (`campaign()` / `placement()`) is keyed on those section ids; give a new section its own.
- `quiz.html` — AI IQ Test interactive quiz with client-side state machine (intro → quiz → results)
- `privacy.html` / `terms.html` — Legal pages
- `es.html` / `fr.html` / `de.html` / `it.html` / `pt-br.html` / `zh-hans.html` — Spanish, French, German, Italian,
  Brazilian Portuguese and Simplified Chinese homepages (`/es`, `/fr`, `/de`, `/it`, `/pt-br`, `/zh-hans`). **Generated** by
  `node blog-engine/build-i18n.mjs` from `index.html` plus the dictionary `blog-engine/i18n/home.json`; never hand-edit
  them. After changing English copy on the homepage, run the generator: it names every dictionary entry the change made
  stale and every new string with no translation, and refuses to write if a script or JSON-LD block would break.
  `--check` builds in memory without writing. The blog, path pages, quiz and legal pages are English-only.

**All CSS and JavaScript are inlined** in each HTML file. There are no external stylesheets or script files,
except `/consent.js`, `/iro.css` and the mascot player `/assets/iro/motion/iro-motion.js` (see Assets).

### Design System (CSS variables in `:root`)
- **Homepage and its six locale pages (Iro 4.0, "night academy"):** deep indigo `--bg:#0B0920`, mint `--accent:#34E8AE`
  for actions, gold `--gold:#FFCB52` for rewards and eyebrows, violet `--violet:#8F6BFF` for magic. The tokens are
  re-pointed at the top of `index.html` and the 4.0 rules live in the block marked `V4 — Iro 4.0` at the end of its
  `<style>`, which wins by order. Colour comes from the painted art; surfaces stay dark so it glows.
- **Every other page** (quiz, blog, path pages, landing pages, legal) carries the same 4.0 palette: `/iro.css` holds
  the tokens, and the hard-coded colours in those pages and in the generator templates (`blog-engine/build.mjs`,
  `build-paths.mjs`) were remapped from the earlier navy (#0A0E1A) + cyan (#00E5FF) theme. They keep their old
  layouts; only the homepage has the world art. Their cards are flat, like the homepage's: the block marked
  `flat cards` in `/iro.css` paints every box one solid colour, so a new box needs its class added there, not its own
  glass. Never reintroduce the navy/cyan literals. Rank colours (bronze, silver, gold, platinum, Diamond `#9FD8FF`)
  are not brand tokens and stay as they are.
- **Homepage hero:** on desktop the painted plate sits behind the whole first screen. On phones (≤640px) the plate
  hangs from the top behind the nav and Iro stands in it above the headline, so the world is the first thing seen;
  the phone mock follows the CTAs. The plate has a dormant slot for an ambient video loop: set `data-loop` (and
  optionally `data-loop-phone`) on `#worldPlate` to a clip rendered at the plate's 1914:822 crop. It never loads under
  reduced motion or Save-Data.
- **Between the hero and the final CTA** the sections share one night sky (the block marked `THE JOURNEY` at the end
  of the homepage `<style>`): a starfield, a soft seam where sections meet, a dotted trail into each heading and a
  distant ridge before the academy and before the final CTA. It is static paint; keep additions that cheap.
- **Academy map (`#world`):** with a mouse over the map it zooms to 1.12 and follows the cursor so every edge can be
  reached, then settles back on leave (`--mx/--my/--mz` on `.acad-art`). Mouse only; never on touch or under reduced
  motion. **App tour (`#showcase`):** the angled side phones reach past `.ia-stackvp`, so that box must not clip;
  `.ia-sec` clips horizontally instead.
- Fonts: "Geist" (headings), "Outfit" (body), "JetBrains Mono" (numbers/monospace), self-hosted from
  `assets/fonts/` via `/assets/fonts/fonts.css`. Do not reintroduce Google Fonts links: for visitors who get the
  cookie banner, a page must contact no third party before they answer it.
- Responsive breakpoints: 1024px, 768px, 480px

### Quiz Engine (`quiz.html`)
- 3 quiz sets of 10 questions each (30 total), in a fixed order: everyone starts on set 1, and only the retake button
  moves on to set 2, then 3, then 1. Nothing is random. The published score data is about set 1, so changing a set 1
  question breaks that comparison
- Answer options are **not** shuffled: they show in the order they are stored. Page copy must not say otherwise
- Each question has: text, 4 options, correct index, difficulty (easy/medium/hard), topic, `why` (one plain sentence on
  why the answer is right, always shown) and `nudge` (the Iro path line, hidden on short screens where it does not fit)
- `topic` is what PostHog receives and what picks the result link. Rename a topic for visitors in `topicLabel()` only
- Copy says the quiz takes "about 4 minutes". Do not write "2 minutes": most people need longer
- Streak counter with animated feedback words ("Nice!", "On fire!", "Genius!")
- Results map scores to rank tiers (Bronze 0-3, Silver 4-5, Gold 6-7, Platinum 8-9, Diamond 10)
- Identifies weakest topic, shows it in a card above the buttons and links to a page about it
- The main result button depends on the device, decided in the result template: iPhone and iPod get the App Store, everyone
  else (iPad, Android, computers) gets the web app, and the other one is the small link below. `consent.js` reads the
  `href` for `cta_clicked`; `data-placement="page"` keeps the placement value it has always had
- On phones the question, the sticky progress line and Next must all stay on screen, also with the cookie banner open.
  The CSS block `THE RUN ON PHONES` and the scroll to top in `showQuestion()` belong together; do not ship one alone
- Focus moves to each question, to Next after an answer, and to the result heading. `#quizSay` (`role="status"`) speaks
  the feedback. The 1-4 keys work wherever the focus is; Enter moves on only while focus
  is on the question or on nothing
- Supports `?score=X` URL parameter for friend challenge mode

### Analytics
- PostHog integration tracks: quiz_started, quiz_answer (with question/topic/difficulty), quiz_completed, quiz_shared
- Everything analytics loads through `/consent.js`. Visitors in the EU, EEA, UK and Switzerland (and anyone whose country
  is unknown) get the cookie banner and are tracked only after Accept. Everyone else is tracked by default with no
  banner: `middleware.ts` sets the first-party cookie `iro_region=open` from Vercel's `x-vercel-ip-country` header for
  them, and `consent.js` reads it. The country list is `CONSENT_COUNTRIES` in `middleware.ts`. Every page footer
  carries a `<a href="#cookie-settings">Cookie settings</a>` link that reopens the banner (it is how default-tracked
  visitors reject); keep it on new pages.

### Assets
All images are served locally from the `assets/` folder via relative paths (e.g., `src="assets/diamond-kiro.png"`). Nothing is pulled from a CDN or external image host, including third-party badges, which are
downloaded into `assets/badges/`. The folder contains:
- **Iro 4.0 art, imported from the app repo** by `python3 blog-engine/import-iro40-art.py <Kiro-App checkout>` (never
  hand-edit; re-run the importer): `assets/iro/` (Iro, the purple penguin, at each rank: `<rank>-rest.webp`, plus
  `bronze-wave`, `bronze-cheer`, `gold-proud`), `assets/ranks/` (rank crests), `assets/world/` (the hero plate
  `hero-world.webp` + `-1100`, the Train map `academy.webp` with its animated waterfall/torch sprites, the three
  building interiors `studio-*.webp`, `covers/` path cover art, `skills/` Operator icons). The same script rewrites the
  app icon files, the homepage social card `assets/og/index.png` and the sitewide fallback card `assets/og-card.png`
  (the same image; used by pages with no card of their own and by `iro.json`).
- **Iro is animated** on the homepage and its locale pages: `assets/iro/motion/` holds the player
  (`iro-motion.js`, the one deliberate external script, loaded after `load` and never under reduced motion or
  Save-Data) and one pack per placement (`hero`, `academy`, `ranks`, `pro`, `final`: the app's own rig as an SVG plus
  animation baked from the app's own acting code). **Never hand-edit the packs**; re-run
  `node blog-engine/export-iro-motion.mjs <Kiro-App checkout>` and then the identity check. An `<img data-iro="<pack>">`
  is swapped for the rig in the same box; the picture stays as first paint and as the fallback. Style mascots by
  class (the rig is an `<svg class="... iro-live">`, so `img.`-qualified selectors miss it), and keep CSS bob/float
  animations on `.iro-static` only, so they never fight the real animation. Everything else (clip types, markup
  attributes, the script API, sizes, adding one of the app's other performances) is in `blog-engine/IRO-MOTION.md`.
- `assets/ui/stopwatch.webp`: the mint-and-gold stopwatch on the first hero chip. Site-only art made in the 4.0
  style, because the app has no time asset; the other two chip icons are real app art (`assets/ranks/gold.webp`,
  `assets/iro/brand-mark.webp`). The importer does not touch this folder.
- Legacy mascot images for 6 rank tiers (`*-kiro*.png|webp`, the chrome robot penguin). No page uses them any more
  (the quiz moved to `assets/iro/` too); some older social cards still show that mascot. New work uses `assets/iro/`.
- App icon in multiple sizes (256, 512, favicon, apple-touch-icon)
- 6 app screenshots used in the gameplay showcase (named `01-node-map-...`, `02-hero-...`, etc.)

**Screenshot currency:** `assets/screens/` holds several generations of app
shots. Raw uploads live in dated folders (`assets/app pics 8.12/` is the most
recent) and are converted into `assets/screens/`. Always use the newest
version of a screen: check `ls -lat assets/screens/` before referencing one.
As of the Iro 4.0 import (masters in `assets/iro-4.0/raw/<lang>/`, light UI)
the current set is `learning-path`, `path-list`, `prompt-builder` (the
match-pairs exercise), `create-path`, `train-world`, `ask-iro`,
`operator-build` and `certificate`, each with a localized copy per locale.
`duels-tab` and `image-lab` are still the 8.12 dark-UI captures, and the older
`node-map`, `prompt-lab`, `duel-victory` and `skill-tree` shots are
superseded; none of those should be used on new work.

**Localized shots:** a locale homepage shows `assets/screens/<locale>/<name>.webp`
(+ `.jpg`) instead of the English shot when both files exist there; the swap
happens in `blog-engine/build-i18n.mjs`. Import raw captures (named with the
app's screenshot-panel labels like `de-01-learn.png`, or `<locale>-<name>`) with
`python3 blog-engine/import-app-screens.py <folder>`, then run the generator.
`bash blog-engine/capture-app-screens.sh <Kiro-App checkout>` does the whole run headless
(the app's own capture tool, all 8 scenes x 7 languages, then import + generator).

**Social proof and "free" claims:** the star rating shown is the US App Store's (4.7); the ratings count (178) is
worldwide; learners are 4,500+. Keep the US rating and the worldwide count as separate statements. **"4,500+
learners" and the 178 ratings are the owner's numbers (set 2026-12-30).** Never dress it up as active or verified users, and
check with the owner before changing it or using it anywhere new.

**Free access (owner's wording, set 2026-12-24):** the paywall is off on iPhone and on the web, so both get the same
free plan. Describe it as "one full lesson a day, free" on every page that mentions free access. Say all paths are
open; never say that all lessons are free. Ask Iro is "10 free Ask Iro questions". Do not say the web app may ask
people to go Super after the first lesson, and do not say the Daily Challenge or a friend invite earns an extra
lesson charge (only 300 gems do). The AI quiz takes about four minutes. The shared banner line and headlines live in
`blog-engine/partials/bottom-banner.mjs`, and the translated ones in `blog-engine/i18n/blog-ui.json`. If the paywall
comes back, every one of these lines has to change again.

**Super Iro (since app version 4.0.5):** the paid plan is Super Iro, never "Pro"; $59.99 a year from 1 January 2027 (about
$5 a month, 50% below twelve months at $9.99). Mention "formerly Iro Pro" only on fact pages. Catalog: 36 paths and "700+
lessons (with community paths)", which is 464 of our own plus 304 in public community paths. Outfits for Iro cost gems
or are won by learning, never money. Duels are against simulated opponents, never live. When the app's courses change,
the topic pages, `blog-engine/content/paths/*.json` and `llms/*.md` that list lesson titles must change with them.

OG/Twitter meta images use the absolute URL `https://www.tryiro.com/assets/...` for social preview cards.

## Design Context

See `.impeccable.md` for full design tokens and rationale. Key points:

### Users
Mix of ambitious professionals and curious learners. Mobile-first, 5-min daily sessions. Emotions: excitement + empowerment.

### Brand Personality
Bold, playful, smart, sleek, ambitious, futuristic. High energy and game-like with premium tech substance.

### Aesthetic Direction
- Dark mode only. Iro 4.0 is a night-time academy world: deep indigo (#0B0920), mint (#34E8AE) accent, gold rewards,
  violet magic, lit by the app's own painted art (the academy, Iro, path covers)
- The mascot is Iro, a purple penguin whose crown changes with rank. Show Iro, the world and the app together
- Flat, solid indigo cards with a thin line (no glass, no glow), chunky game buttons, ambient motion that is cheap
  and stops under `prefers-reduced-motion` (sparkles, torch flicker, pointer parallax), and Iro himself acting with
  the app's own animation: one figure at a time, a moment when he is first seen and then a quiet idle, never constant
  showing off
- Anti-reference: NOT generic edtech and NOT "AI SaaS blue gradient"
- Reference vibe: a premium cozy game you step into, with Duolingo's clarity

### Design Principles
1. **Game, not classroom** — lean into competitive gamification
2. **Premium darkness** — depth through layered flat surfaces; glow belongs to the art and the rewards, not to a card
   (the homepage's Super Iro plan is the one exception)
3. **Motion with purpose** — animations reinforce feedback loops
4. **Bold simplicity** — large type, clear hierarchy, one focal point per screen
5. **Accessible energy** — WCAG AA contrast, keyboard nav, reduced-motion support
