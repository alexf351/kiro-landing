# Iro AI · Summit

**One homepage study, built on the three original directions.** Open the [interactive ZIP](Iro-Summit.zip), extract both folders, then open `design_handoff_home/summit/index.html`. If your browser restricts local files, run `python3 -m http.server 3000 --bind 127.0.0.1` from the extracted root or the repository root and visit [the local preview](http://127.0.0.1:3000/design_handoff_home/summit/). No build, credentials or signup needed. External links lead to real services.

**Review in two minutes.** Try the mini-lesson and select “at 9 a.m.”, improve the prompt and copy it. Watch the memory figure. Select Prompt Lab and play the comparison. Enlarge Ask Iro, switch Gold to Iridescent and explore Claude’s path under Tool mastery.

[Full desktop](review/summit-1440.jpg) · [Full tablet](review/summit-820.jpg) · [Full phone](review/summit-390.jpg)

![Summit hero](review/hero-1440.jpg)

| Interaction | Desktop | Phone |
|---|---|---|
| Opening | [1440](review/hero-1440.jpg) | [390](review/hero-390.jpg) |
| Fact checking feedback | [1440](review/feedback-1440.jpg) | [390](review/feedback-390.jpg) |
| Revision and reusable prompt | [1440](review/complete-1440.jpg) | [390](review/complete-390.jpg) |
| Prompt Lab comparison | [1440](review/lab-1440.jpg) | [390](review/lab-390.jpg) |
| Ask Iro visual explanation | [1440](review/coach-1440.jpg) | [390](review/coach-390.jpg) |
| Iridescent tier | [1440](review/rank-1440.jpg) | [390](review/rank-390.jpg) |
| Claude curriculum | [1440](review/paths-1440.jpg) | [390](review/paths-390.jpg) |

## Direction

Valley gave Iro a place. Practice gave visitors a decision. Field Guide showed why that decision matters. Summit opens with an actual learning map in the morning valley and closes the progression story at dusk. The original violet penguin carries the identity. Geist and italic Fraunces give the copy a more adult voice. The artwork behind the character is original scenery.

The sequence moves from familiar tools to a small, useful win, then shows how the product extends that win through learning, deliberate practice and coaching. The sample teaches a specific habit. Trace a claim to its source and tell AI how to handle missing facts. The visitor leaves with a reusable instruction. The real product tour is separate from the simulated example.

A second, deeper route starts at Curriculum in the navigation. Professionals can inspect the catalog before playing. A concrete feedback-analysis workflow explains Think, Execute and Scale as a way to work, without promising a new feature.

## Coverage and trade-offs

| Area | Production checkout at e31ecd8e | Summit |
|---|---|---|
| Entry | Scenic hero, release badge, proof, QR, quiz and multiple app options | Real map, approved penguin, one device-aware app action and one on-page exercise. Login remains separate. |
| Learning | Lesson and tool showcases separated by an academy scene | Tool use cases, two-step exercise, real paths, visual Lesson Brief and matching screen. Podcast and AI News open from the learning sequence. |
| Training | Academy and daily product tour | One interactive world map view and four stations with individual demos. Prompt Lab, Image Lab, Library and simulated Duels have distinct purposes. |
| Personalization | Distributed across feature and screen sections | Ask Iro and Create Studio shown together with real stills and footage. Post to Path is described within Create. |
| Progress | Skill profile and game mechanics | Six selectable rank tiers with entry XP, Operator profile, gear, quests, streaks, chests, leagues, achievements and sample certificate. |
| Depth | Selected tools, routes, FAQ and linked content | All 34 bundled paths with lesson totals and three title samples per path. Five editorial groupings keep browsing manageable. |
| Trust and subscription | Ratings, review carousel, plan comparison and extensive FAQ | One sourced review excerpt, terms at the point of entry, Pro FAQ and routes to the actual offer. No price or trial guarantee. |
| Navigation | Broad SEO and conversion surface | Focused resources, educational routes, rank quiz, login, Android updates and legal links. All production pages remain intact. |

The prior concepts each showed only a slice of the app. Summit retains all requested released feature families. Some receive a concise mention instead of their own demo, including Post to Path, league standings, achievements and streaks. Six rank tiers stand in for every individual division. We left out unverified aggregate claims, pricing tables, legacy assets, unreleased curriculum changes, Discover and hearts. The homepage quiz remains a link. QR handoff, full locale navigation, consent UI, waitlist collection, large SEO link lists and AI referral prompts remain on production. These omissions keep the study isolated and avoid duplicating operational integrations.

For comparison, the prior studies measured about 3,400–3,700 CSS pixels tall at 390 px. Summit measured 9,107, versus 15,435 for the [production checkout](../review/base-390.jpg). Desktop measured 8,122 versus 12,285. These are initial states, with expandable sections and no fixed page-height target. The [desktop baseline](../review/base-1440.jpg) includes consent UI.

## Independent review

- **First-time beginner.** Recognizable tools and a familiar meeting note reduce the cost of trying. Feedback on incorrect phrases gives a hint without advancing. The sample tests verification more than creation, so the next step now offers a reusable prompt.
- **Working professional.** Specific path titles and a real Prompt Lab comparison are stronger evidence than a general promise of productivity. The opening landscape still signals a game. Curriculum is directly reachable from the header for visitors who want depth first.
- **Mobile visitor.** The art sits below the promise and actions. The learning spread becomes a sequence of cropped plates, and rank selection and videos are manual. Several phone previews contain small text. Full-size dialogs, descriptive copy and playback controls help, but physical device testing is still needed.
- **Potential subscriber.** The page shows what can justify payment and flags gated access after the sample and at the final action. It cannot quote an individual offer. Verify consistency between the actual storefront, account experiment and website before moving this into production.

## Evidence and accuracy

Reviewed the [product overview](https://app.notion.com/p/40fbc8587a89812fb1cdd7bda6fc81bc), [brand library](https://app.notion.com/p/42fbc8587a898134824ec027a10b3579), [4.0 catalog](https://app.notion.com/p/431bc8587a898136948ae03db604133c) and [education strategy](https://app.notion.com/p/433bc8587a8981ae88ddfe78d768c0a2), together with these sources.

- [App main 3b7d86e0](https://github.com/alexf351/Kiro-App/tree/3b7d86e0ad7e6c936ab21d9fb9b33fdc3a806b00) was inspected read-only. The app manifest says 4.0.1. Counting actual PATHS and lesson arrays in data/paths.ts gives 34 and 522. The old file header is stale. catalog.js contains only labels, counts and first, middle and last lesson titles. Rebuild or recheck this snapshot before launch. Rank tier thresholds come from data/ranks.ts.
- The Jenny1263 quotation is a verbatim July 5 excerpt from data/paywallProof.ts corroborated by the production review list. The store listing could not be re-read. Reconfirm before release. No rating, active learner count or speculative outcome is shown.
- lib/hardWall.ts, app/lesson.tsx, app/paywall.tsx and lib/webBilling.web.ts show separate server-controlled web access, account exceptions and package-specific trial availability. Live flag values and regional offers are unknown. No app lesson is promised for free. The standalone sample neither awards XP nor writes user state.
- Current website destinations support web and iPhone. Android gets web access and an updates link. Native Android availability is unconfirmed. Cloud network policy returned 403 for tryiro.com. The production comparison uses the checked-out master, not a live storefront or authenticated session.
- All 12 silent MP4s and 11 thumbnails are byte-identical to approved 4.0 entries in [VidGen 36268c8f](https://github.com/alexf351/VidGen/tree/36268c8f8d1142558fe45f514d75bc483d3e0b09/assets/iro-4.0/demo-library). Clips include fixtures, illustrative progress, simulated scores and archived news. The podcast clip demonstrates the player without audio. The gallery uses current website 4.0 captures, D1 icon and existing approved mascot files. Older dark cyan images mixed into the screenshot folder were excluded.

## Delivery and validation

The study lives entirely under `design_handoff_home/summit/` on `design/iro-homepage-studies`, based on e09e1225. Existing Vercel branch suppression, .vercelignore and sitemap generator exclusions apply. HTML additionally declares noindex, nofollow and noarchive. No production metadata, structured data, authentication, analytics initialization, payment logic, experiment, prior preview or app repository change.

Rebuild the private package with `python3 design_handoff_home/summit/package.py`. The bundle includes only required local files, media and font licenses. Full-page review images stay outside the ZIP. No hosted HTTP preview or forwarding tool was available in this environment.

- Tested the extracted ZIP over loopback with Chromium 156 and Playwright at 320, 360, 375, 390, 430, 600, 760, 768, 820, 940, 960, 1024, 1152, 1280, 1440 and 1920 px. No document overflow, uncaught errors or missing resources observed. Inspected desktop, tablet, mobile and interaction captures. Adjusted mobile rank alignment, typography, lab cues, score disclosure and the completion handoff after review.
- At 390, 820 and 1440 checked answer feedback, retry, clipboard copy, all curriculum groups, rank switching, FAQ, screen enlargement, video playback and dialog dismissal. Keyboard checks covered skip link, menu, Escape, lesson, focus return, ranks and curriculum. Reduced motion skips scripted reveals and smooth scrolling.
- axe-core 4.14.1 reported no violations at those three widths on entry, lesson completion and the Lesson Brief video dialog. This limited automated pass does not certify accessibility.
- Video files load only on demand. The initial local resource bodies excluding HTML measured roughly 0.60–0.74 MB across widths, with browser lazy-loading variation. No video requests occurred at entry. The extracted package was checked against source bytes. These measurements do not predict live Core Web Vitals.
- Tested iPhone, embedded iPhone and Android user-agent routing plus incoming campaign and click ID forwarding on app links. The embedded iPhone handoff uses tryiro.com/download. Confirmed the existing cta_clicked format through a local stub. No production tracker is initialized. External clicks go to real services.

Before launch, revalidate pricing, platform listings, proof, catalog and experiment flags, then test real Safari and Android devices, screen readers, consent, translated layouts, attribution through redirects, login, checkout and paid conversion. Restore production-only integrations when adapting the approved design. No public test or deployment is part of this study.
