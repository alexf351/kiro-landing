# Iro 4.0 · Simplified hero and static Academy

[Download the private preview](Iro-Selective.zip) · [Desktop](review/index-1440.jpg) · [Tablet](review/index-820.jpg) · [Phone](review/index-390.jpg) · [Previous review](https://github.com/alexf351/kiro-landing/tree/cf1cbc5a/design_handoff_selective)

Extract the ZIP and open **review.html**. For full mascot motion or if the browser restricts local files, run `python3 -m http.server 3060 --bind 127.0.0.1` from the extracted directory and open [the comparison menu](http://127.0.0.1:3060/review.html). App, store and site links open real destinations.

**Start with [the new hero](review/hero-1440.jpg).** Open `hero.html` to compare with `control.html`. The subtitle and “2,000+ learners” come directly from the production homepage. The launch badge, feature chips and worldwide rating count stay out. The AI rank quiz returns as a text link beside the primary action. Below 420 px the label shortens to “Take the AI quiz”. The US rating and “Free to start” are inherited from the existing homepage. Recheck the rating, learner count and offer before release.

[Phone](review/hero-390.jpg) · [Small phone](review/hero-320.jpg) · [Tablet](review/hero-820.jpg) · [Small desktop](review/hero-1025.jpg) · [QR dialog](review/qr-1440.jpg) · [Android](review/android.jpg)

The App Store is the primary action on iPhone and desktop. The browser app remains available through navigation. The desktop QR control opens the original code at a larger size. Android visitors get a primary web action, the same quiz link and an expandable waitlist. The navigation and footer are unchanged. Watch quiz starts, results-to-store clicks, web entries and QR scans separately. Any conversion impact is unknown.

| Page | What to inspect |
|---|---|
| `control.html` | Portable production reference. |
| `baseline.html` | Shared accessibility improvements only. Use this to isolate the features. |
| `hero.html` | Simplified opening screen with the rest of the baseline intact. |
| `academy.html` | Only the compact mobile tabs differ from the baseline. Read the original email comparison and switch between the illustrated rooms. No Academy videos. |
| `lesson.html` | Open the two-question sample under How it works. Try “On Friday”, then “At 9 a.m.”. Choose the source-only rule. The revision has one iPhone acquisition link and an eligibility-qualified trial note. |
| `index.html` | Simplified hero, collapsed mini-lesson and compact Academy tabs. The original eight-screen daily carousel stays intact. |
| `tour.html` | Later review only. Three Ask Iro choices, a real small-business goal screen and a specific client-proposal example. The example is editorial copy. The approved catalog lacks a complete work-themed build, so this view stops at the goal. |

![Academy with the original example without a video](review/after-world-1440.jpg)

## What was corrected

The previous copy transform applied an assumption about a possible web wall across all offers. It also changed the comparison baseline. It has been removed. The builder checks pricing, FAQ, final CTA and JSON-LD against production. It preserves the original header on all pages except the two explicit hero previews, which also check offer text, QR reference, store, web, quiz and form references. The existing “Free to start”, daily iPhone lesson, “7 days free” and “Try 7 days free” are preserved. The Android hero omits the old free-access promise.

[App onboarding](https://github.com/alexf351/Kiro-App/blob/3b7d86e0/app/index.tsx#L5173) includes a first lesson. [The wall logic](https://github.com/alexf351/Kiro-App/blob/3b7d86e0/lib/hardWall.ts) uses separate native and web switches with Pro and legacy exceptions. [The paywall](https://github.com/alexf351/Kiro-App/blob/3b7d86e0/app/paywall.tsx#L768) checks trial eligibility per package and person. A configured annual offer cannot establish that every visitor qualifies. I could not confirm live switches or storefront terms. Before revising the web sentence, check new and existing accounts on both web and iPhone. A blanket statement that every web user needs Pro after the first lesson would ignore those exceptions.

The comparative audit uses [master 498a9cce](https://github.com/alexf351/kiro-landing/tree/498a9cce), [the three initial studies](https://github.com/alexf351/kiro-landing/tree/e09e1225/design_handoff_home), [Summit](https://github.com/alexf351/kiro-landing/tree/16bf80e4/design_handoff_home/summit) and [Summit Round 2](https://github.com/alexf351/kiro-landing/tree/1336876b/design_handoff_home/summit-plus). The live host returned 403 during the original comparison. Captures are local renders.

## Section audit

| Area | Production advantage or gap | What the studies contribute and decision |
|---|---|---|
| Navigation and hero | The original gives many links, counts, chips and the QR code equal prominence. | Keep the illustrated world, typography, phone and one XP cue. Give the headline and download room to stand out. |
| Social proof | Reviews sit beside the initial buying decision. The horizontal strip needs keyboard access. | Summit moves one excerpt much lower. Keep the existing proof in place. Reconfirm the live numbers before any future release. |
| How it works | Learn, Practice and Progress are legible on desktop. Three stacked screenshots take longer to scan on a phone and cannot be answered. | Use Practice’s participation, Valley’s short challenge and Summit’s missing-fact lesson. The collapsed invitation adds a choice below the current three steps. |
| Academy | The moving penguin, rooms and email comparison explain what to expect. | Keep the example readable immediately. Remove all Academy playback controls and assets. |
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
| More rooms | [Library](review/library-1440.jpg) · [Duels](review/duel-1440.jpg) | [Library](review/library-390.jpg) · [Duels](review/duel-390.jpg) |
| Later · Daily tour | [Original](review/before-showcase-1440.jpg) · [New](review/after-showcase-1440.jpg) | [Original](review/before-showcase-390.jpg) · [New](review/after-showcase-390.jpg) |
| Later · Ask Iro | [Original](review/before-coach-1440.jpg) · [New](review/after-coach-1440.jpg) | [Original](review/before-coach-390.jpg) · [New](review/after-coach-390.jpg) |
| Later · Create Studio | [Original](review/before-create-1440.jpg) · [New](review/after-create-1440.jpg) | [Original](review/before-create-390.jpg) · [New](review/after-create-390.jpg) |


## Measurement at current traffic

The historical click rates describe different periods and do not estimate a feature effect. The reviewer reported roughly 100–150 consenting homepage visitors per week and considerable variation. The PostHog request did not complete here. At those volumes the earlier illustrative 6,340-visitor test would take about 42–64 weeks, even before allowing for returning visitors. A conventional split test for a modest effect is impractical at that volume.

1. Before any release, confirm the event definition, consented population and source mix. Record four full weeks of baseline counts. Keep offer wording stable. Check store redirects and the in-app-browser help overlay separately.
2. If approved, introduce the hero alone. Check app, browser and quiz routing, QR scans and waitlist signups. Compare against the same traffic sources and dates of the week.
3. Review weekly counts and rolling four-week trends. Divide unique consenting homepage visitors with at least one `cta_clicked` event for `app_store` by all unique consenting homepage visitors in the same window. Deduplicate across the whole window. Include visitors who never scroll. Break down by device and campaign where counts allow. Report intercepted clicks separately. Track quiz entry, web entry, attributable trial starts and paid conversions independently.
4. Once the hero trend can be interpreted, consider the collapsed sample by itself as the next change. Monitor quiz displacement, completions and the iPhone link. Keep the later tour out. Treat observed movements as directional and watch for traffic changes. Roll back broken routes or material regressions. No experiment or public rollout is running.

## Implementation and limits

The branch `design/iro-selective-integration` disables its Vercel deployments and uses the existing handoff exclusion. The production site, original studies and app remain unchanged. Rebuild with `python3 -B design_handoff_selective/build.py`. Only the separate coach tour includes recordings, both loaded on demand. The [earlier Academy cut](https://github.com/alexf351/kiro-landing/tree/82d6fffb/design_handoff_selective) remains in the branch history. The local package suppresses telemetry and form submissions, replaces two external directory images with text, resolves links to real destinations and declares noindex. The shared accessibility transform handles the review strip, language label, inline link visibility, region name and reduced motion. No changes to prices, billing or entitlements.

**Validation.** In Chromium 156 the combined preview passed horizontal overflow checks at 18 widths from 320 to 1920 px. Tested keyboard operation, reduced motion, map pins, the lesson, retry, the separate coach tour and touch emulation. The combined page returned no axe-core violations at 390, 820 and 1440 px. Tested the QR dialog with keyboard, Escape and backdrop clicks, and the Android form layout from 320 to 1025 px. No initial MP4 requests were observed. The unchanged control still has pre-existing accessibility findings.

All 123 inherited link destinations match the control. The web link in the hero is Android-only. The quiz in the hero, navigation and dedicated section still leads to /quiz. Verified URLs against the control under desktop, embedded iPhone and Android user agents. Local tracker checks covered the hero quiz event, App Store and web actions and existing campaign parameters. The two hero actions fit on one line at 25 tested widths between 320 and 1920 px. This review excludes physical devices, an actual QR scan, screen readers, live form submissions, field performance, payments and conversion lift.
