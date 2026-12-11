# Iro 4.0 · Selective homepage experiments

**Test the Academy demos first.** A visitor who selects a building is already asking what happens inside. Show the actual activity beside the existing Start training action. The mini-lesson is the more ambitious test of product value before a paywall. Its main risk is competing with the rank quiz.

[Download the private ZIP](Iro-Selective.zip) · [Combined desktop](review/index-1440.jpg) · [Tablet](review/index-820.jpg) · [Phone](review/index-390.jpg) · [All 44 captures](review)

Extract everything and open **review.html**. Choose the combined page, the historical control, an access wording pass, the common baseline, or each treatment separately. For full mascot motion or restricted file URLs, run `python3 -m http.server 3052 --bind 127.0.0.1` inside the extracted folder and visit [the private comparison menu](http://127.0.0.1:3052/review.html). No build or account needed. External links leave the preview. The original control deliberately retains old offer language for comparison.

**Review sequence** — select Prompt Lab and play Image Lab. Try the Library and Duel Arena pins. Open the mini-lesson below How it works, select “On Friday” and then “At 9 a.m.”. Choose the instruction to flag unconfirmed details. Under A day in Iro, switch to Ask Iro to play the memory quiz, then Create Studio to inspect a goal, plan, result and the import entry point.

![Academy map with playable Prompt Lab and Image Lab examples](review/after-world-1440.jpg)

## Decision and evidence

The supplied periods have 84 clicks from 1,348 visitors (6.23%) and 43 from 363 (11.85%). That is a 5.61 percentage point difference, about 90% relative. The smaller period contains just 43 clicks. Confirm both numerators count distinct people and both denominators use the same visitor definition, consent rules, campaign mix and time window. These are historical observations. They give no causal estimate for the design change or these proposals.

I compared desktop and mobile renders of [production source 498a9cce](https://github.com/alexf351/kiro-landing/tree/498a9cce51d58cfd85f3026bc2729b2f93611338), [Valley, Practice and Field Guide](https://github.com/alexf351/kiro-landing/tree/e09e1225/design_handoff_home), [Summit](https://github.com/alexf351/kiro-landing/tree/16bf80e4/design_handoff_home/summit) and [Summit Round 2](https://github.com/alexf351/kiro-landing/tree/1336876b9de08d47865ee95b3484220bf2121eec/design_handoff_home/summit-plus). I used the map and carousel, answered the exercise and played the coaching and custom path recordings. The live host returned HTTP 403 here. The comparison uses the fetched default branch rendered in Chromium. Live personalization, server routing and consent states may differ.

## Section audit

| Area | Production advantage or gap | What the studies contribute and decision |
|---|---|---|
| Navigation and hero | The app, quiz, QR handoff, proof, art and actual learning map share one composition. The phone layout places the first action ahead of most of the device. | Valley has a memorable mascot, Field Guide has confident hierarchy and Practice makes participation immediate. All three change the first decision substantially. Keep the current layout, font, art, navigation and links. Qualify one access phrase separately. |
| Social proof | Reviews sit beside the initial buying decision. The horizontal strip needs keyboard access. | Summit moves one excerpt much lower. Keep the existing proof in place. Reconfirm the live numbers before any future release. |
| How it works | Learn, Practice and Progress are legible on desktop. Three stacked screenshots take longer to scan on a phone and cannot be answered. | Use Practice’s participation, Valley’s short challenge and Summit’s missing-fact lesson. The collapsed invitation adds a choice below the current three steps. |
| Academy | Building selection, rooms and moving penguin make the product memorable. Visitors get descriptions and a text comparison. Image Lab is hard to find. | Summit Round 2’s strongest addition is seeing a real result. Keep the map and its three pins. Replace the static prompt comparison with two playable examples. Add a clip in each remaining room. |
| Tool worlds | Existing illustrated covers lead directly to tool pages. | Summit’s five tool selectors and grouped curriculum overlap this area. Keep the linked covers and existing paths route. A second directory would cost mobile space. |
| Daily tour | Eight screens, swipe, arrows and tabs give breadth. Coach and Create are at positions four and six. On phones a user may pass the stack before seeing either. | Preserve the original daily tour. Give both activities top-level choices in the same footprint. Use Field Guide’s stepwise comparison and Summit’s selectable recordings. No extra run of full-height sections. |
| Operator, ranks and quiz | The skill universe already gives progress a visual home. The rank quiz is a distinct acquisition route. | Summit’s changing outfit is enjoyable but would duplicate the rank story. Defer until there is evidence of confusion. Keep quiz placement. |
| Pricing, FAQ and final action | The old page assumes web access and trial availability. The app can make different decisions by platform and account. | Separate wording corrections for trust. Keep plan destinations, numeric prices, visual hierarchy, Android forms and iPhone actions. No change to checkout or entitlements. |
| Footer, directories and indexing | Existing internal resources, translations, attribution and structured content are valuable. | Retain these routes. Keep the concept artwork, new typefaces and competing footers out. Only the private copies are noindex. |

## Compare the changes

| Surface | Desktop before / after | Phone before / after |
|---|---|---|
| Full page | [Original](review/control-1440.jpg) · [Combined](review/index-1440.jpg) | [Original](review/control-390.jpg) · [Combined](review/index-390.jpg) |
| Tablet | [Original](review/control-820.jpg) · [Combined](review/index-820.jpg) | |
| How it works | [Original](review/before-how-1440.jpg) · [Invitation](review/after-how-1440.jpg) | [Original](review/before-how-390.jpg) · [Invitation](review/after-how-390.jpg) |
| Lesson | [Feedback](review/exercise-1440.jpg) · [Completion](review/win-1440.jpg) | [Feedback](review/exercise-390.jpg) · [Completion](review/win-390.jpg) |
| Academy | [Original](review/before-world-1440.jpg) · [Labs](review/after-world-1440.jpg) | [Original](review/before-world-390.jpg) · [Labs](review/after-world-390.jpg) |
| More rooms | [Library](review/library-1440.jpg) · [Duels](review/duel-1440.jpg) · [Playback](review/demo-1440.jpg) | [Library](review/library-390.jpg) · [Duels](review/duel-390.jpg) · [Playback](review/demo-390.jpg) |
| Daily tour | [Original](review/before-showcase-1440.jpg) · [New](review/after-showcase-1440.jpg) | [Original](review/before-showcase-390.jpg) · [New](review/after-showcase-390.jpg) |
| Ask Iro | [Original](review/before-coach-1440.jpg) · [New](review/after-coach-1440.jpg) | [Original](review/before-coach-390.jpg) · [New](review/after-coach-390.jpg) |
| Create Studio | [Original](review/before-create-1440.jpg) · [New](review/after-create-1440.jpg) | [Original](review/before-create-390.jpg) · [New](review/after-create-390.jpg) |
| Create examples | [Plan](review/plan-1440.jpg) · [Import](review/import-1440.jpg) | [Plan](review/plan-390.jpg) · [Import](review/import-390.jpg) |
| Plan language | [Original](review/before-pricing-1440.jpg) · [Qualified](review/after-pricing-1440.jpg) | [Original](review/before-pricing-390.jpg) · [Qualified](review/after-pricing-390.jpg) |

## Priorities, testing and rollback

| Group | Expected value | Effort and risk | Diagnostic measures | Reversal |
|---|---|---|---|---|
| Shared baseline | Avoid surprising someone assigned the web wall. Make the review strip keyboard reachable, identify links, name the directory region and align language control and reduced motion. | Low implementation effort. Offer copy can affect clicks. Verify native terms, update common wording before testing, then establish a fresh baseline. | Store and web clicks by platform, subscription entry and support signals. | Keep verified terms in both arms. Accessibility and copy are independent transforms. |
| 1 · Academy | Turn interest in a building into evidence of practice. | Low to medium. The replacement loses the no-click email example. Video data use and distraction are the risks. | Room selection, requested recordings, training CTA and overall store rate. | Omit `academy`. Original panels and map code remain. |
| 2 · Mini-lesson | Let a beginner learn one fact-checking habit before paying. | Medium. Another decision can delay entry or divert rank-quiz visitors. | Sample opens and completions, lesson CTA, quiz entry and overall store rate. | Omit `lesson`. All work is local with no saved progress. |
| 3 · Personal tour | Make coaching and custom learning easy to discover. | Medium. More modes add choice, and the current surfing example is less persuasive for professionals. | Tour selection, example requests, onward app entry and paid starts where attributable. | Omit `tour`. Keep the original carousel, anchors and timer. |

**Rollout proposal.** No experiment is running. After approval, confirm consent, deduplication, bot and internal filters and how in-app browsers behave. The existing App Store click can also open the Safari help overlay. Count it consistently as intent and report the intercepted subset separately. Validate assignment and telemetry with an A/A check before testing one change at a time. Keep the web paywall assignment stable and independent, or stratify by it where observable.

Randomize eligible visitors 50/50 on first homepage exposure with sticky assignment. Primary metric is distinct assigned homepage visitors with at least one `cta_clicked` where `cta=app_store`, divided by all distinct assigned homepage visitors in that arm. Use a fixed window such as 24 hours after first exposure, with equal follow-up. Include visitors who never scroll to the section. Use the same consented population throughout. Compare overall rates with a 95% interval and break down by device, referrer and embedded browser for diagnosis.

At an illustrative 11.85% control rate, detecting a 20% relative lift to about 14.21% needs roughly **3,170 visitors per arm** at 80% power and two-sided 5% significance using a two-proportion approximation. Recalculate after validating the baseline. Agree on a minimum worthwhile effect and a fixed sample in advance, cover whole weekly cycles, allow attribution to mature and avoid stopping on favorable daily results. If traffic is insufficient, report uncertainty. Do not promote an experiment on demo engagement alone.

Monitor web app entry, quiz clicks, page errors, video failures and mobile responsiveness separately. Track trial starts and paid subscriptions only with a reliable join and a longer prespecified attribution window. Roll back broken routing, access or performance immediately. If evidence supports adoption, ramp the winning group gradually and recheck paid outcomes. Keep the others independently switchable.

## Implementation and verification

- Branch `design/iro-selective-integration` is based on `498a9cce`. The production root index, consent implementation, routes, app and earlier studies were left alone. Vercel branch deployment is disabled and the existing handoff exclusion applies. No production experiment, public deployment, merge or advertising spend.
- Run `python3 -B design_handoff_selective/build.py` to regenerate the seven local pages and review menu. The builder reads the production homepage and adds the selected groups before its existing attribution scripts. For future adoption use the selected enhancements against production. The private HTML copies deliberately disable production telemetry and form submissions, replace two external footer images with their alt text, resolve internal links to the actual site and set noindex. The canonical and all ten structured data blocks remain, with offer and FAQ text aligned in the corrected versions.
- Source of truth was [Kiro-App main 3b7d86e0](https://github.com/alexf351/Kiro-App/tree/3b7d86e0ad7e6c936ab21d9fb9b33fdc3a806b00), especially `lib/hardWall.ts`, `app/post-to-path.tsx` and `data/paths.ts`. The catalog snapshot has 34 paths and 522 lessons. The seven recordings match the [approved Iro 4.0 library](https://github.com/alexf351/VidGen/tree/36268c8f8d1142558fe45f514d75bc483d3e0b09/assets/iro-4.0/demo-library) by Git hash. Media loads on request. The silent clips include example outputs, scores and a simulated opponent.
- The business goal is a still from the real app. The approved full build shows surfing. Post to Path highlights the actual Import & Learn button and explains the next steps with an example. There is no recording of that flow in the approved library. No URL or upload is processed. The mini-lesson awards no XP and bypasses no entitlements.
- Tested the extracted bundle on loopback in Chromium 156 at 320, 360, 375, 390, 430, 540, 600, 760, 768, 800, 820, 912, 960, 1024, 1152, 1280, 1440 and 1920 px. Visually inspected desktop, tablet and phone captures. The closed combined page added 189, 246 and 284 px respectively at 1440, 820 and 390. No document overflow, uncaught errors or missing local resources observed.
- Verified all seven clips start, Escape cleanup and return focus, correct and incorrect lesson answers, retry, map pins, carousel navigation, example choices, deep links and reduced motion. Tested iPhone 13 and Pixel 5 touch emulation. Checked the original 123 links against the portable control on desktop, embedded iPhone and Android, including default UTMs. Confirmed incoming click IDs, campaign forwarding, intercepted store clicks and CTA event placements with a local stub. `homepage_sample` would record the group and action when a consented tracker exists. A requested demo is not a completed view.
- axe-core 4.14.1 found three rule categories on the portable mobile and tablet control and four on desktop. No violations were reported on integrated entry or the scoped exercise, completion, Academy, coaching, creation and image dialog checks at 390, 820 and 1440. This is not accessibility certification.
- Initial local resource bodies excluding HTML rose by about 28 KB across the three main widths. No MP4 was requested on entry. The 10.4 MB ZIP includes all recordings. This comparison uses private copies in a lab, with no live consent scripts or field performance measurements.
- Before release verify the current offer, regional pricing, ratings and review counts, consented tracking, real Safari, Android and embedded browsers, screen readers, translations, redirects, signup and checkout. Production proof and price figures are inherited snapshots. No native Android listing or paid conversion improvement is asserted.
