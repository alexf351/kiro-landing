# Iro AI · Summit refined

[Download the interactive ZIP](Iro-Summit-Refined.zip) · [Original Summit](../summit/) · [Full desktop](review/summit-1440.jpg) · [Tablet](review/summit-820.jpg) · [iPhone layout](review/summit-390.jpg)

Extract the entire ZIP and open `design_handoff_home/summit-plus/index.html`. Keep the two extracted folders together. If local files are restricted, run `python3 -m http.server 3014 --bind 127.0.0.1` from the extracted root and open [the loopback preview](http://127.0.0.1:3014/design_handoff_home/summit-plus/). This second method was used for validation. The sample, gallery, fonts and recordings are local. App, store, account and site links go to real services.

![The morning valley, full learning map and two entry routes](review/hero-1440.jpg)

## Review the experience

1. Follow **Try a mini-lesson here**. Pick “on Friday” to see a hint, then “at 9 a.m.” and the rule about missing details. Copy the reusable prompt or continue into Iro.
2. Open the memory diagram in Learn. In Training Grounds, compare the Prompt Lab result with the image built from a description. On a phone, swipe or use the named controls. Escape closes each demo.
3. Ask for a quiz, then choose “What should I work on?” for the coaching example. In Create Studio, switch from the finished path to the goal and play the full build.
4. Change Gold to Iridescent and browse the tool paths. Check the Pro FAQ before following a product link.

| Detail | Desktop | Phone |
|---|---|---|
| Hero and entry | [Web first](review/hero-1440.jpg) | [App Store first](review/hero-390.jpg) |
| Sample completion | [Revision and prompt](review/complete-1440.jpg) | [Handoff](review/complete-390.jpg) |
| Learn | [Three stages](review/learn-1440.jpg) | [Concepts](review/learn-390.jpg) |
| Training Grounds | [Four activities](review/training-1440.jpg) | [Image Lab](review/training-390.jpg) |
| Ask Iro | [Diagram](review/coach-1440.jpg) · [Quiz](review/quiz-1440.jpg) | [Diagram](review/coach-390.jpg) · [Quiz](review/quiz-390.jpg) |
| Playback | [Quiz recording](review/player-1440.jpg) | [Quiz recording](review/player-390.jpg) |
| Create Studio | [Plan](review/plan-1440.jpg) · [Result](review/create-1440.jpg) | [Plan](review/plan-390.jpg) · [Result](review/create-390.jpg) |
| Rank exploration | [Iridescent](review/rank-1440.jpg) | [Iridescent](review/rank-390.jpg) |

## From the original Summit to this revision

The morning valley still introduces the learning map. The visitor checks a real-world claim, sees how lessons work, chooses a practice activity, gets help and builds a personal path. The summit at dusk marks progress. The curriculum and FAQ give prospective subscribers a way to check the depth and terms.

| Area | Original Summit | Refined Summit |
|---|---|---|
| Type | Geist with italic Fraunces | Bricolage Grotesque headlines with tight spacing, upright violet emphasis and Geist for reading and controls. Both fonts are local. |
| Entry | Explore Iro | Get Iro in navigation, explicit App Store and Start on Web choices at both ends. Contextual Start Learning links follow the completed exercise, Learn, Training and progression. |
| Learning | Smaller stills and separate actions | Large playable stages for an actual path, memory explanation and matching exercise. Podcast mode and AI News remain reachable. |
| Training | One shared preview and accordion | Four independently playable examples, a separate map tour and selectable full screens on phones. Prompt Lab shows a rewrite, Image Lab turns words into a picture, the library supplies templates and Duels adds a timed choice. |
| Personalization | Two compact cards | Separate Ask Iro and Create Studio chapters. Three coaching choices and three stages of a recorded build make the difference visible. |
| Depth | 12 recordings, sample, rewards, curriculum, review and FAQ | 16 recordings with the same standalone sample and full curriculum snapshot. No core Summit feature removed. |

The added space is intentional. At 1440 px the page grew from 8,122 to 9,503 px. At 390 px it grew from 9,107 to 10,955 px. A visitor can skip directly to practice, coaching or curriculum through the navigation.

## Critical review

- **AI beginner.** The invented meeting time is understandable without technical vocabulary. “AI agent” is a harder example, so the prompt leads directly to an illustrated explanation. Check whether beginners can repeat the missing-fact rule in their own words.
- **Working professional.** The copyable instruction, kickoff brief and workflow for customer feedback make practical value visible. The approved surfing example shows flexibility, though a recorded project-specific path would make a stronger case for a work purchase.
- **Mobile social visitor.** Both destinations appear before the phone illustration. Swiping preserves screen size but can hide the second and later examples. The four named selectors help. Test discovery and the download handoff in real embedded browsers.
- **Potential subscriber.** A complete exercise and visible coaching, labs and custom path give concrete reasons to continue. The offer still depends on the account and platform. Measure activated learners and paid conversion by placement before drawing conclusions from clicks.

## Evidence and boundaries

- Built beside [original Summit at 16bf80e4](https://github.com/alexf351/kiro-landing/tree/16bf80e4602dde512d722006c084297901de4a1d/design_handoff_home/summit) on `design/iro-homepage-studies`. The original and earlier studies, production pages, metadata, structured data, experiments, tracking initialization, authentication, checkout and app are unchanged. Branch deployments are disabled, the handoff directory is excluded from Vercel and sitemap generation, and the document declares noindex, nofollow and noarchive.
- [App main at 3b7d86e0](https://github.com/alexf351/Kiro-App/tree/3b7d86e0ad7e6c936ab21d9fb9b33fdc3a806b00) was reviewed read-only. The 4.0.1 source in `data/paths.ts` gives 34 paths and 522 lessons. The explorer uses five editorial groups and first, middle and last examples. The six entry thresholds follow `data/ranks.ts`. The five-minute positioning follows the website. Individual duration varies.
- [Approved 4.0 recordings](https://github.com/alexf351/VidGen/tree/36268c8f8d1142558fe45f514d75bc483d3e0b09/assets/iro-4.0/demo-library) matched all 16 Git blob hashes. Posters use actual screen captures, thumbnails and full video frames. No mascot artwork was modified. Silent examples include simulated progress, scores, opponents and archived news. The coach is a recorded tour. Post to Path inputs follow `app/post-to-path.tsx`. There is no approved recording of that exact flow, so the nearby screenshot is labeled Create Studio.
- The July 5 Jenny1263 excerpt matches `data/paywallProof.ts` and website copy. No ratings or user counts added. Cloud network restrictions prevented a live tryiro.com or Apple storefront check. The unchanged English App Store SVG came from [a mirrored copy](https://github.com/mastodon/joinmastodon/blob/7fcc10c56d1ab7476807d5b35c42119b6d409146/public/badges/app-store.svg). Reconfirm the badge against Apple's current kit, the listing and the review before publication.
- Web and iPhone destinations follow the production source. iOS prioritizes the App Store (ID 6759628066), with the existing tryiro.com/download handoff in recognized embedded browsers. Other devices prioritize app.tryiro.com. Android has a web route and an updates link. Google Play availability remains unverified. Login stays on web.
- `lib/hardWall.ts` and `lib/webBilling.web.ts` describe account and offer variations. No live pricing, trial duration or free app lesson is promised. The sample has no XP, backend writes or access implications. Live flags, redirects, login and payment were not exercised.

## Validation

The ZIP was rebuilt with `python3 design_handoff_home/summit-plus/package.py` and checked against all 60 source files. The extracted copy ran over loopback in Chromium 156 with Playwright.

- Tested 320, 360, 375, 390, 430, 600, 760, 768, 820, 940, 960, 1024, 1152, 1280, 1440 and 1920 px. No horizontal document overflow, uncaught errors or missing local resources observed. Reviewed desktop, tablet, phone and detail screenshots. Adjusted media spacing, playback control placement, focus order and image space reservation after inspection.
- At 390, 820 and 1440 px checked all 16 videos for playback start, dialog cleanup, screen enlargement, coaching and path choices, tool examples, incorrect and correct lesson feedback, copy, retry, all six ranks, all 34 paths across five groups and FAQs. Keyboard checks included skip link, navigation, answer selection, gallery, Escape, focus restoration, ranks and curriculum. Touch emulation covered iPhone 13 and Pixel 5. Reduced motion disables scripted transitions and smooth scrolling.
- axe-core 4.14.1 found zero violations across nine checks covering entry, completion and the memory video dialog at all three sizes. This is a limited screen, with manual assistive technology testing still needed.
- Initial local resource bodies were about 0.59–0.78 MB excluding HTML. Zero MP4s were requested on entry. The 17.4 MB ZIP includes all offline recordings. No field performance or conversion data was collected.
- Confirmed destination order, campaign and click ID forwarding and the hero `cta_clicked` payload using a local stub. The study sends no production telemetry. Validate consent, redirects, real iOS Safari and Android, screen readers, live offers and end-to-end attribution before any release.
