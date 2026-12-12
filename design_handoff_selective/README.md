# Iro 4.0 · Academy and mini-lesson review

[Download the private preview](Iro-Selective.zip) · [Desktop](review/index-1440.jpg) · [Tablet](review/index-820.jpg) · [Phone](review/index-390.jpg) · [Previous review](https://github.com/alexf351/kiro-landing/tree/b1e74a60/design_handoff_selective)

Extract the ZIP and open **review.html**. For full mascot motion or if the browser restricts local files, run `python3 -m http.server 3060 --bind 127.0.0.1` from the extracted directory and open [the comparison menu](http://127.0.0.1:3060/review.html). App, store and site links open real destinations.

**Recommendation.** Start with Academy alone if approved. It preserves the immediate lesson in the email comparison and gives interested visitors a way to see real gameplay. Review the collapsed sample next. The combined page shows how both fit together. Keep the personal tour separate until it has a complete work-related recording.

| Page | What to inspect |
|---|---|
| `control.html` | Portable production reference. |
| `baseline.html` | Shared accessibility improvements only. Use this to isolate the features. |
| `academy.html` | Select Prompt Lab on the map or tab bar. Read both prompts, then choose “See Iro score a prompt”. The Library and Duel Arena retain the original illustrated rooms. Image Lab remains in the Pro list. |
| `lesson.html` | Open the two-question sample under How it works. Try “On Friday”, then “At 9 a.m.”. Choose the source-only rule. The revision has one iPhone acquisition link and an eligibility-qualified trial note. |
| `index.html` | First wave together. The original eight-screen daily carousel stays intact. |
| `tour.html` | Later review only. Three Ask Iro choices, a real small-business goal screen and a specific client-proposal example. The example is editorial copy. The approved catalog lacks a complete work-themed build, so this view stops at the goal. |

![Academy with the original example and one playable demo](review/after-world-1440.jpg)

## What was corrected

The previous copy transform applied an assumption about a possible web wall across all offers. It also changed the comparison baseline. It has been removed. The builder checks every variant against the original hero, pricing section, FAQ, final CTA and JSON-LD. The existing “Free to start”, daily iPhone lesson, “7 days free” and “Try 7 days free” are preserved. All web sentences stay the same pending verification.

[App onboarding](https://github.com/alexf351/Kiro-App/blob/3b7d86e0/app/index.tsx#L5173) includes a first lesson. [The wall logic](https://github.com/alexf351/Kiro-App/blob/3b7d86e0/lib/hardWall.ts) uses separate native and web switches with Pro and legacy exceptions. [The paywall](https://github.com/alexf351/Kiro-App/blob/3b7d86e0/app/paywall.tsx#L768) checks trial eligibility per package and person. A configured annual offer cannot establish that every visitor qualifies. I could not confirm live switches or storefront terms. Before revising the web sentence, check new and existing accounts on both web and iPhone. A blanket statement that every web user needs Pro after the first lesson would ignore those exceptions.

The comparative audit uses [master 498a9cce](https://github.com/alexf351/kiro-landing/tree/498a9cce), [the three initial studies](https://github.com/alexf351/kiro-landing/tree/e09e1225/design_handoff_home), [Summit](https://github.com/alexf351/kiro-landing/tree/16bf80e4/design_handoff_home/summit) and [Summit Round 2](https://github.com/alexf351/kiro-landing/tree/1336876b/design_handoff_home/summit-plus). The live host returned 403 during the original comparison. Captures are local renders.

## Section audit

| Area | Production advantage or gap | What the studies contribute and decision |
|---|---|---|
| Navigation and hero | The app, quiz, QR handoff, proof, art and actual learning map share one composition. The phone layout places the first action ahead of most of the device. | Valley has a memorable mascot, Field Guide has confident hierarchy and Practice makes participation immediate. All three change the first decision substantially. Keep the current layout, font, art, navigation and links. Preserve production offer wording across all comparisons. |
| Social proof | Reviews sit beside the initial buying decision. The horizontal strip needs keyboard access. | Summit moves one excerpt much lower. Keep the existing proof in place. Reconfirm the live numbers before any future release. |
| How it works | Learn, Practice and Progress are legible on desktop. Three stacked screenshots take longer to scan on a phone and cannot be answered. | Use Practice’s participation, Valley’s short challenge and Summit’s missing-fact lesson. The collapsed invitation adds a choice below the current three steps. |
| Academy | Building selection, rooms and moving penguin make the product memorable. Visitors get descriptions and a text comparison. Image Lab is hard to find. | Summit Round 2’s strongest addition is seeing a real result. Keep the map and its three pins. Keep the readable before/after prompt. Show one complete example of building and submitting a prompt, receiving a score and seeing why it worked. The other rooms explain their value without extra play buttons. |
| Tool worlds | Existing illustrated covers lead directly to tool pages. | Summit’s five tool selectors and grouped curriculum overlap this area. Keep the linked covers and existing paths route. A second directory would cost mobile space. |
| Later · Daily tour | Eight screens, swipe, arrows and tabs give breadth. Coach and Create are at positions four and six. On phones a user may pass the stack before seeing either. | Preserve the original daily tour. For a later iteration, give both activities top-level choices in the same footprint. Use Field Guide’s stepwise comparison and Summit’s selectable recordings. No extra run of full-height sections. |
| Operator, ranks and quiz | The skill universe already gives progress a visual home. The rank quiz is a distinct acquisition route. | Summit’s changing outfit is enjoyable but would duplicate the rank story. Defer until there is evidence of confusion. Keep quiz placement. |
| Pricing, FAQ and final action | The onboarding lesson, ordinary lessons and trial eligibility are different decisions. | Leave the existing terms in all versions. Verify live flags and applicable offers separately. No change to checkout or entitlements. |
| Footer, directories and indexing | Existing internal resources, translations, attribution and structured content are valuable. | Retain these routes. Keep the concept artwork, new typefaces and competing footers out. Only the private copies are noindex. |

## Compare the changes

| Surface | Desktop before / after | Phone before / after |
|---|---|---|
| First wave | [Original](review/control-1440.jpg) · [First wave](review/index-1440.jpg) | [Original](review/control-390.jpg) · [First wave](review/index-390.jpg) |
| Tablet | [Original](review/control-820.jpg) · [First wave](review/index-820.jpg) | |
| How it works | [Original](review/before-how-1440.jpg) · [Invitation](review/after-how-1440.jpg) | [Original](review/before-how-390.jpg) · [Invitation](review/after-how-390.jpg) |
| Lesson | [Feedback](review/exercise-1440.jpg) · [Completion](review/win-1440.jpg) | [Feedback](review/exercise-390.jpg) · [Completion](review/win-390.jpg) |
| Academy | [Original](review/before-world-1440.jpg) · [Prompt Lab](review/after-world-1440.jpg) | [Original](review/before-world-390.jpg) · [Prompt Lab](review/after-world-390.jpg) |
| More rooms | [Library](review/library-1440.jpg) · [Duels](review/duel-1440.jpg) · [Playback](review/demo-1440.jpg) | [Library](review/library-390.jpg) · [Duels](review/duel-390.jpg) · [Playback](review/demo-390.jpg) |
| Later · Daily tour | [Original](review/before-showcase-1440.jpg) · [New](review/after-showcase-1440.jpg) | [Original](review/before-showcase-390.jpg) · [New](review/after-showcase-390.jpg) |
| Later · Ask Iro | [Original](review/before-coach-1440.jpg) · [New](review/after-coach-1440.jpg) | [Original](review/before-coach-390.jpg) · [New](review/after-coach-390.jpg) |
| Later · Create Studio | [Original](review/before-create-1440.jpg) · [New](review/after-create-1440.jpg) | [Original](review/before-create-390.jpg) · [New](review/after-create-390.jpg) |


## Measurement at current traffic

The historical click rates describe different periods and do not estimate a feature effect. The reviewer reported roughly 100–150 consenting homepage visitors per week and considerable variation. The PostHog request did not complete here. At those volumes the earlier illustrative 6,340-visitor test would take about 42–64 weeks, even before allowing for returning visitors. A conventional split test for a modest effect is impractical at that volume.

1. Before any release, confirm the event definition, consented population and source mix. Record four full weeks of baseline counts. Keep offer wording stable. Check store redirects and the in-app-browser help overlay separately.
2. After approval, introduce only the Academy version. Mark the release date. Check routing, errors and mobile playback immediately. Keep the original panel available as the rollback. Measure room selection and demo requests as diagnostics.
3. Review weekly counts and rolling four-week trends. Divide unique consenting homepage visitors with at least one `cta_clicked` event for `app_store` by all unique consenting homepage visitors in the same window. Deduplicate across the whole window. Include visitors who never scroll. Break down by device and campaign where counts allow. Report intercepted clicks separately. Track quiz entry, web entry, attributable trial starts and paid conversions independently.
4. Once the Academy trend can be interpreted, consider the collapsed sample by itself as the next change. Monitor quiz displacement, completions and the iPhone link. Keep the later tour out. Treat observed movements as directional and watch for traffic changes. Roll back broken routes or material regressions. No experiment or public rollout is running.

## Implementation and limits

The branch `design/iro-selective-integration` disables its Vercel deployments and uses the existing handoff exclusion. The production site, original studies and app remain unchanged. Rebuild with `python3 -B design_handoff_selective/build.py`. The ZIP includes one Academy clip and two recordings for the separate coach preview. The [13.5-second edit](media/prompt-lab-light.mp4) uses the [approved Prompt Lab footage](https://github.com/alexf351/VidGen/blob/36268c8f8d1142558fe45f514d75bc483d3e0b09/assets/iro-4.0/demo-library/clips/prompt-lab-full-light.mp4). The learner selects details for an email asking for a raise and sends the prompt to Iro. The score belongs to that example. Playback is on demand. The local package suppresses telemetry and form submissions, replaces two external directory images with text, resolves links to real destinations and declares noindex. The shared accessibility transform handles the review strip, language label, inline link visibility, region name and reduced motion. No changes to prices, billing or entitlements.

**Validation.** The extracted preview was exercised over loopback in Chromium 156 at 18 widths from 320 to 1920 px, including iPhone 13 and Pixel 5 touch emulation. The first-wave pages had no observed horizontal overflow, missing local resources or uncaught errors. At 390, 820 and 1440 px the Academy and two separate coach recordings started, keyboard operation and dialog focus return worked, and the sample supported errors, completion and retry. The first-wave page and scoped interactions returned zero axe-core violations in the tested states. This is not a screen-reader audit.

All 123 inherited links matched the portable control under desktop, embedded iPhone and Android user agents. The test verified campaign and click ID forwarding and the iPhone completion event with a local tracker stub. Initial resource bodies rose by about 24 KB excluding HTML. No initial MP4 requests were observed. At 390 px the first-wave page grew from 15,419 to 15,711 px, in the initial measurement before scrolling. The [tablet Academy](review/after-world-820.jpg) also keeps the static comparison. No live payments, field performance, trial eligibility or conversion effect were tested.
