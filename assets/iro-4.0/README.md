# Iro 4.0 marketing screenshots

Approved **Iro 4.0** App Store screenshots and the raw app captures behind them, for marketing content, social posts, website updates and video generation. These are the exact files uploaded to App Store Connect for version 4.0 (December 2026), copied byte for byte with no recompression.

Folder names follow this site's lowercase locale convention (`pt-br`, `zh-hans`, as in `assets/screens/<locale>/`). App Store locale codes: en, fr, de, es, it, pt-BR, zh-Hans.

These are full-size masters, kept out of deployments by `.vercelignore` (like the other raw uploads) so they do not add weight to tryiro.com. To use one on the site, make a web-sized `.webp` + `.jpg` copy in `assets/screens/` as described in CLAUDE.md.

## Two kinds of screenshot

| Folder | What it is | Size | Use it for |
|---|---|---|---|
| `app-store/<lang>/` | **Promotional.** The final App Store image: marketing headline and subhead, colored background, iPhone frame and Iro artwork around the app screen. | 1320 x 2868 PNG (6.9" iPhone master) | Posts and pages where you want the finished App Store look. Do not add more text on top. |
| `raw/<lang>/` | **Raw.** The plain in-app capture: no headline, no frame, no background. Light appearance. | 1290 x 2796 PNG (native capture size) | Putting the screen in your own phone mockup, video phone shots, crops and zooms. |
| `headers/<lang>/product-page-header.png` | **App Store product-page header** banner: Iro artwork with the localized headline. | 3840 x 1646 PNG | Wide hero banners. Apple's header safe area is x1097 y493, 1646 x 661; keep the headline and Iro's face inside it when cropping. |

Only the highest-resolution master of each image is included. The smaller App Store sizes (1284 x 2778, 1206 x 2622, 1125 x 2436) are downscales of the same art and were left out on purpose.

## Languages

| Folder | Language |
|---|---|
| `en` | English |
| `fr` | French |
| `de` | German |
| `es` | Spanish (serves es-ES Spain and es-MX Mexico) |
| `it` | Italian |
| `pt-br` | Portuguese (Brazil) |
| `zh-hans` | Chinese (Simplified) |

The Spanish set is shared by both Spanish storefronts, Spain (es-ES) and Mexico (es-MX). There is no separate es-MX folder; use `es` for both.

## Screens

The same filename means the same screen in every folder and language, and the number is its position in the App Store listing. Each raw file is the capture used inside the promotional file of the same name.

| File | English App Store headline | What the screen shows |
|---|---|---|
| `01-learn-map.png` | Learn AI Like A Game | Learn tab map: the learning path with lesson nodes, streak and XP counters, the "How to Talk to AI" lesson card with a Start button, and Iro the penguin on the path. |
| `02-tool-mastery-paths.png` | Master Top AI Tools | Your Paths, Tool Mastery section: one path per AI tool (ChatGPT, Claude, Gemini, Perplexity, Grok, Copilot, Cursor, DeepSeek, NotebookLM) with a progress bar on each. |
| `03-practice-match-exercise.png` | Practice In 5 Minutes | A match-pairs exercise ("Match each tool to what it does best"): tools on the left, descriptions on the right, lesson progress bar on top. |
| `04-create-custom-path.png` | Turn Any Goal Into Training | Create tab: "What do you want to learn?" goal box that turns a goal into a custom path, creation options, and community picks below. |
| `05-train-world.png` | Train In Your AI World | Train tab: an illustrated world map with buildings to visit (Prompt Lab, Library, Duel) and Iro standing in the plaza. |
| `06-ask-iro-coach.png` | Get Coached By Iro | Ask Iro, the personal AI learning coach: a chat thread naming the strongest and lightest skills and suggesting what to practice next, with Copy prompt and Open Prompt Lab actions. |
| `07-operator-progress.png` | Build Your AI Operator | Progress tab, Operator build: an Operator type ("The Automation Architect") with six skill stats around Iro (Strategy, Research, Prompting, Execution, Automation, Writing) and the current rank. |
| `08-shareable-certificate.png` | Earn Shareable Certificates | A certificate of completion for the AI Foundations path, with Add to LinkedIn profile and Share certificate buttons. |

Headlines in the other languages are translations of the English ones. The raw captures show the app UI in the folder's language.

## Paths

```
assets/iro-4.0/app-store/en/01-learn-map.png ... 08-shareable-certificate.png
assets/iro-4.0/app-store/fr/01-learn-map.png ... 08-shareable-certificate.png
assets/iro-4.0/app-store/de/01-learn-map.png ... 08-shareable-certificate.png
assets/iro-4.0/app-store/es/01-learn-map.png ... 08-shareable-certificate.png
assets/iro-4.0/app-store/it/01-learn-map.png ... 08-shareable-certificate.png
assets/iro-4.0/app-store/pt-br/01-learn-map.png ... 08-shareable-certificate.png
assets/iro-4.0/app-store/zh-hans/01-learn-map.png ... 08-shareable-certificate.png
assets/iro-4.0/raw/en/01-learn-map.png ... 08-shareable-certificate.png
assets/iro-4.0/raw/fr/01-learn-map.png ... 08-shareable-certificate.png
assets/iro-4.0/raw/de/01-learn-map.png ... 08-shareable-certificate.png
assets/iro-4.0/raw/es/01-learn-map.png ... 08-shareable-certificate.png
assets/iro-4.0/raw/it/01-learn-map.png ... 08-shareable-certificate.png
assets/iro-4.0/raw/pt-br/01-learn-map.png ... 08-shareable-certificate.png
assets/iro-4.0/raw/zh-hans/01-learn-map.png ... 08-shareable-certificate.png
assets/iro-4.0/headers/en/product-page-header.png
assets/iro-4.0/headers/fr/product-page-header.png
assets/iro-4.0/headers/de/product-page-header.png
assets/iro-4.0/headers/es/product-page-header.png
assets/iro-4.0/headers/it/product-page-header.png
assets/iro-4.0/headers/pt-br/product-page-header.png
assets/iro-4.0/headers/zh-hans/product-page-header.png
```

## Notes for agents

- Pick by filename; there is no need to open every image. Promotional = `app-store/`, plain screen = `raw/`.
- These replace nothing. Older screenshots elsewhere in this repo are earlier app versions and stay where they are; prefer these for anything showing Iro 4.0.
- Do not regenerate, recolor or recompress these files. Make resized copies elsewhere if a smaller size is needed.
- Iro is available on iPhone and on the web at app.tryiro.com.
