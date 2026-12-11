# Iro AI · Three homepage studies

**Start with Valley, then try Practice before choosing a direction.** Valley gives Iro a world visitors can recognize. Practice is the best test of whether a stranger can see the value of the product in under a minute. My recommendation is to use Valley's identity and put Practice’s three decisions directly behind its “Try a lesson” button. That combination remains a proposal. The three builds below are separate.

## Private review

[Download the standalone ZIP](./Iro-studies.zip), extract both folders and open `design_handoff_home/index.html` in a normal browser with JavaScript enabled. Use the links in each footer to switch. External links open the real services. No login is needed to play the examples.

Alternatively, from the root of this branch run `python3 -m http.server 3000 --bind 127.0.0.1` and open [the chooser](http://127.0.0.1:3000/design_handoff_home/). This also works from the extracted ZIP root. These URLs require the server on your own computer. The Cloud workspace had no authenticated HTTP port or forwarding tool. No public deployment was requested or made.

| Study | Local route | Full desktop | Full mobile | Try this |
|---|---|---|---|---|
| A · Valley | [Open](http://127.0.0.1:3000/design_handoff_home/valley.html) | [1440](review/valley-1440.jpg) | [390](review/valley-390.jpg) | Pick an unsupported assignment, then correct it. Switch the phone to the Operator profile. |
| B · Practice | [Open](http://127.0.0.1:3000/design_handoff_home/practice.html) | [1440](review/practice-1440.jpg) | [390](review/practice-390.jpg) | Answer all three decisions, replay, then compare the two launch prompts. |
| C · Field Guide | [Open](http://127.0.0.1:3000/design_handoff_home/field.html) | [1440](review/field-1440.jpg) | [390](review/field-390.jpg) | Choose Add context and find the invented details. Select Set limits. Swipe the app plates on mobile. |
| Master checkout | Existing root | [1440](review/base-1440.jpg) | [390](review/base-390.jpg) | Compare the number of competing actions before the first exercise. |

![Valley](review/valley-cover.jpg)
![Practice](review/practice-cover.jpg)
![Field Guide](review/field-cover.jpg)

## What is weakening the current page

Audited the current GitHub master e31ecd8e, rendered locally in Chromium at 1440 × 960 and 390 × 844. The Cloud domain policy returned 403 for tryiro.com and declined added network access. Live delivery, regional variations, third-party scripts and current storefronts remain unverified.

- **Identity and hierarchy.** The penguin, map and “Learn AI like a game” are assets worth keeping. The bright mint emphasis, night sky, floating achievements, tiny release tag, feature chips and review strip all compete for first place. The clearest brand signal becomes the smallest character beside a tilted phone. Give Iro one job per scene.
- **Rhythm and writing.** Successive centered two-tone headings, all-caps markers and repeated rounded containers give unrelated ideas equal emphasis. Five minutes, ranks and rewards explain duration and incentives. A short decision about an unsupported fact explains why this skill matters.
- **Product proof and trust.** The strongest proof is the real matching exercise. It comes after a collection of claims. Show a sample first. Keep verified review provenance and honest platform-specific pricing before rollout. Sample progress inside product imagery is illustrative.
- **Conversion.** Navigation, store, quiz, QR and browser links compete early. On mobile the consent notice crosses the first product screen. The baseline measured 12,285 CSS pixels high on desktop and 15,435 on mobile, with 124 links in the document. Make the primary action device-aware, keep login easy to find and offer sampling without sign-up. Preserve the quiz, QR handoff, language choices, consent, in-app-browser escape and Android updates in production.
- **Motion and access.** Ambient movement, review scrolling and multiple rewards ask for attention without teaching a step. Use progress, changed feedback and screen transitions to signal cause and effect. Under reduced motion, axe flagged the review scroller's keyboard access, insufficiently differentiated inline links and content outside landmarks on both sizes, plus a desktop summary label mismatch. These are triage findings. No production fixes were applied.
- **Performance.** Master includes about 259 KB of HTML before compression. Local resource bodies excluding HTML measured about 342 KB mobile and 565 KB desktop during initial load with third-party requests blocked. Large scenery has a real mobile cost. Keep illustration separate from app captures and measure actual LCP after selecting a direction.

## Creative assessment

| Dimension | A · Valley | B · Practice | C · Field Guide |
|---|---|---|---|
| Art direction | Sunny mountain painting, heavy rounded Nunito type, violet ink and physical button depth. Most ownable silhouette. | A dark practice surface, Space Grotesk and a fine-line wave that shifts with answers. The most restrained, closer to software branding. | Fraunces, ruled margins and a print collage. Strongest editorial voice, weaker instant game recognition. |
| Visitor experience | Inviting for nervous beginners. Mascot reacts to a real ambiguity. The game promise needs a second scroll to prove itself. | Fastest proof of teaching. Feedback explains source, structure and verification. Three decisions can delay the click for a ready buyer. | Strongest explanation of AI judgment. The repair café invitation makes an invented time visible. Reading asks more of impatient traffic. |
| Conversion hypothesis | Best broad acquisition candidate. Clear start and sampling choices. | Best activation candidate for high-intent visitors. Completion hands off to the app without transferring progress. | Strong for organic search, educators and professionals. Less direct about rewards. |
| Responsive craft | Desktop character stands on the ledge. Mobile moves the valley below the copy. Preserve contrast over wider crops. | Buttons stack on phones. Longer feedback can move Continue down on small devices. | Three printed plates become a snap strip with buttons. The next plate peeks into view to suggest swiping. |
| Access and upkeep | Simple buttons, live feedback, mostly static. Illustration requires crop QA and future art direction. | Most interaction state, focus and replay testing. Lightest initial resource load. | Keyboard paging and live revisions. Easy to add examples editorially. Requires review of invented details and their corrections. |
| Local resource bodies, mobile / desktop | 520 / 564 KB | 283 / 283 KB | 588 / 588 KB |

Resource figures are a single Chromium Resource Timing sample in decimal KB at 390 and 1440, excluding the HTML document. Browser lazy-loading distance affects results. These are size checks, not Core Web Vitals or measured conversion outcomes.

### Reference study

Direct viewing of Brilliant, Duolingo, Headway, Linear and Headspace was blocked. The reference pass used published first-party homepage source. No claim about their current rendered appearance or business results is implied.

- [The Odin Project](https://github.com/TheOdinProject/theodinproject/blob/main/app/views/static_pages/home.html.erb) leads with one goal, curriculum entry and landscape before explaining its process. Valley connects the landscape to a named guide.
- [Exercism](https://github.com/exercism/website/blob/main/app/views/pages/index.html.haml) separates exploration from registration and showcases exercises. Practice moves one useful decision ahead of the catalog.
- [p5.js](https://github.com/processing/p5.js-website/blob/main/src/layouts/HomepageLayout.astro) interleaves creative work with reference and examples. Field Guide lets a reader change the draft alongside the argument.
- [Astro](https://github.com/withastro/astro.build/blob/main/src/pages/_components/landing-page/Hero.astro) puts a usable command right at entry. Practice similarly gives the visitor something concrete to do. [DuckDB](https://github.com/duckdb/duckdb-web/blob/main/index.html) uses diagrams specific to individual features. Iro’s corresponding proof is a task and the app’s own screens.

## Product and engineering notes

Reviewed [product](https://app.notion.com/p/40fbc8587a89812fb1cdd7bda6fc81bc), [brand](https://app.notion.com/p/42fbc8587a898134824ec027a10b3579), [creative catalog](https://app.notion.com/p/431bc8587a898136948ae03db604133c) and [curriculum direction](https://app.notion.com/p/433bc8587a8981ae88ddfe78d768c0a2). Inspected app main 3b7d86e0 read-only, including app.json (4.0.1), tab routes, Training Grounds and paywall. The website and app fallback agree on US $49.99 annual and $9.99 monthly. Real package prices and introductory offers depend on storefront and eligibility. No amounts or trial promises appear in these studies. The site lists iPhone, web and Android waitlist. A configured Android build does not establish Play Store availability. Verify all three before release.

The writing exercises are original website samples with deterministic feedback. They do not make model calls, grant XP or promise new curriculum. Approved Iro 4.0 web files in assets/iro and assets/screens were reused unchanged, checked against the English 4.0 captures. New generated art is confined to scenery and the paper-plane collage. Fonts are local with licenses. No endpoints, product code, credentials, payments or production page dependencies changed.

All studies are plain HTML, CSS and deferred JavaScript. The existing design_handoff_* exclusion in .vercelignore and the SEO generator skip these files. Each HTML page also says noindex,nofollow,noarchive. A single branch-specific git.deploymentEnabled entry in vercel.json disables automatic Vercel deployment for design/iro-homepage-studies. Keep this guard on the review branch only. Production HTML, canonical URLs, structured data, sitemaps, content, redirects, consent and analytics initialization remain untouched. Preview CTAs preserve existing campaign keys and the optional cta_clicked hook. No tracker is initialized in the studies. External clicks still reach real services.

### Validation and next decisions

- Reviewed full-page desktop and mobile captures and additional 320, 820 and 1100 renders. Corrected a missing glyph, hover instability, mobile text contrast, the collage edge and the repeated product tour. Added keyboard access and explicit paging to the mobile spread.
- Tested extracted ZIP over loopback HTTP at 320, 360, 390, 430, 768, 820, 960, 1100, 1440 and 1920 CSS pixels in Chromium. No document overflow, missing resources or uncaught page errors recorded. Checked menu and Escape, feedback, all rounds and replay, phone selectors, draft comparison, paging, CTA parameters and a stubbed analytics event. Emulated iPhone 13 and Pixel 5 routing and chooser navigation. Initial-state axe-core at 390 and 1440 reported no violations in these studies. Real device, screen reader, browser matrix, checkout and live analytics validation remain open. The managed browser disallows file URLs, so use the local server if direct opening is restricted.
- Rebuild the portable copy with `python3 design_handoff_home/package.py` after editing. Refresh screenshots separately. Only the review bundle duplicates website assets.
- Before shipping, integrate the chosen presentation into the existing localized production shell, retain deep links, waitlist, QR and in-app browser handling, recheck store terms and evidence for social proof, and test consent overlays and attribution end to end. Run an approved controlled test against master, split by channel and device. Compare app entry per visitor, meaningful practice, trial and verified paid conversions separately. No experiment has been launched.
