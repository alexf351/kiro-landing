# Iro motion: the app's mascot, animated on the website

The Iro on the website is the app's own Iro 4.0. Nothing is redrawn and no move is re-authored
here. The app draws Iro live from a vector rig and plays authored performances on it; the exporter
loads that same rig data and those same acting functions from a Kiro-App checkout, samples them at
30 fps and writes small JSON packs. A small player (9 KB gzipped) puts the rig where a static picture was and sets
the group transforms and layer opacities the app would have set.

| Piece | File | Edit by hand? |
|---|---|---|
| Exporter | `blog-engine/export-iro-motion.mjs` | yes |
| What goes in which pack | `blog-engine/iro-motion.json` | yes |
| Packs (rig SVG + baked clips) | `assets/iro/motion/<pack>.json` | **never**, re-run the exporter |
| Player | `assets/iro/motion/iro-motion.js` | yes |
| Identity check | `blog-engine/tools/check-iro-motion.mjs` | yes |

The app repo is only ever read.

## Export

```bash
node blog-engine/export-iro-motion.mjs <Kiro-App checkout>
```

| Flag | What it does |
|---|---|
| (none) | writes every pack in `iro-motion.json` to `assets/iro/motion/` and prints sizes |
| `--check` | builds in memory and prints sizes, writes nothing |
| `--list` | every performance in the app's Motion Lab, with whether it can be exported |
| `--only hero,academy` | only those packs |
| `--config FILE` | another pack list |
| `--out DIR` | write the packs somewhere else (to try a performance before adding it) |
| `--frames DIR` | also dump reference frames drawn by the app's own renderer, for the identity check |

The app's renderer compiles its TypeScript on the fly and needs `typescript` 5.x (the app pins
`~5.9`; 7.x does not work). Run `npm ci` in the app checkout, or point `NODE_PATH` at any folder
that has it:

```bash
mkdir -p /tmp/ts && (cd /tmp/ts && npm i typescript@5.9)
```

```bash
NODE_PATH=/tmp/ts/node_modules node blog-engine/export-iro-motion.mjs <Kiro-App checkout>
```

After an export, run `node blog-engine/build-i18n.mjs` only if `index.html` changed too. The packs
are shared by the English page and the six locale pages.

## Packs and clips

A pack is one website placement: one rig (at one rank, or all six) plus the clips that placement
plays. One placement loads one file, and only when it comes near the screen.

```json
"hero": { "rank": "bronze", "clips": {
  "idle":  { "type": "idle" },
  "wave":  { "type": "action", "action": "wave", "path": [[1000,1440],[840,1440],[840,2600]] },
  "cheer": { "type": "action", "action": "cheer" },
  "look":  { "type": "facing" } } }
```

Pack fields: `rank` (bronze, silver, gold, platinum, diamond, iridescent), or `"ranks": "all"` with
`"show": "<rank>"` for the rank seen at rest. The rig's frame is the one the app's share stills use
(`assets/iro/<rank>-rest.webp` and friends), so a rig sits exactly on the picture it replaces.
Iridescent gets the taller frame its halo needs.

| `type` | Source in the app | Becomes | Options |
|---|---|---|---|
| `idle` | `iroPose` idle (breath, blinks, glances), 8 s | a loop | |
| `action` | one of the rig's base actions | a one-shot over the idle | `action`; `path` replays stretches of the action's own timeline, `[[fromMs, toMs], ...]` |
| `pose` | one frame of an action, or the master | a held frame | `action`, `t` (ms). Use it to match the static picture |
| `lab` | a Motion Lab performance (`--list`) | a one-shot or a loop; a *held* performance becomes its opening as `<name>` plus `<name>.hold`, a layer that repeats over the idle | `id`, `ms` |
| `walk` | `train/iroWalk` stride | `<name>` (one stride, by phase) plus `<name>.right`, `.down`, `.up` (heading) | |
| `arrive` | `train/iroWalk` arrival hop | `<name>.right`, `<name>.left` | |
| `facing` | `train/iroWalk` looking at a station | `<name>.side`, `.up`, `.smile` | |
| `ascension` | `lib/rankAscension` + `motion/iroRankAscension` | a one-shot that climbs the ranks | `variant` (default: the app's preferred), `final`. Needs `"ranks": "all"` |

Layers (`walk`, `arrive`, `facing`, `.hold`) are stored as what they add to the idle, so the page
can weight and mix them while the idle keeps breathing underneath, as the app does.

### Supported performances

`--list` prints the live catalogue. At app commit `479776c` it holds 91 performances:

- **80 export today.** All 80 were baked in one test pack and pixel-checked against the app's
  renderer: 783 frames, worst frame 0.203% of pixels (see "Identity check").
- **11 do not yet**, because Iro holds a prop the exporter does not draw: `proLaunchCoach` (cape),
  `conversation2`, `noteJot`, `notePlan`, `noteJot3`, `notePlan3`, `notebook` (notebook), `proRise`,
  `proRiseGold`, `proRise3` (turnaround), `proBell` (bell). The exporter refuses them by name rather
  than export Iro without the prop. Supporting them means adding the prop layers to `composeRig`.
- The 22 base actions (`type: "action"`): wave, celebrate, nod, shake, surprised, sad, think, dance,
  talk, takeNotes, write, teach, read, type, cheer, encourage, pageTurn, proud, pump, spin, bounce,
  waveLoop. The ones that hold a prop (takeNotes, write, read, type, pageTurn, teach) have the same
  limit.
- Loop performances longer than the 8 s idle (the 60 s `st*` states) are cut to their first 8 s
  unless the clip sets `ms`; look at the seam before using one.

### Sizes

Measured on the files in `assets/iro/motion/` (Vercel serves them with brotli).

| File | Raw | gzip | brotli | Holds |
|---|---|---|---|---|
| `iro-motion.js` | 27.2 KB | 9.3 KB | 8.1 KB | the player, once per page |
| `hero.json` | 95.3 KB | 15.9 KB | 12.2 KB | bronze rig, idle, wave, cheer, look |
| `academy.json` | 79.4 KB | 14.0 KB | 10.6 KB | bronze rig, idle, walk, arrive, look |
| `ranks.json` | 142.9 KB | 23.9 KB | 18.6 KB | six-rank rig, idle, rank ascension |
| `pro.json` | 135.2 KB | 21.9 KB | 17.1 KB | gold rig, idle, Charged Ascension + its hold |
| `final.json` | 115.1 KB | 19.3 KB | 14.9 KB | bronze rig, idle, victory jump, cheer |

What a pack costs: the rig is 10.5 KB gzip at one rank (18.7 KB with all six), the idle 1.5 KB, a
base action about 1.8 KB, a Motion Lab performance 3 to 5 KB, a walk or arrival 0.5 KB. For
comparison, the same wave as an animated WebP is 0.66 to 2.4 MB and as an alpha video 130 to 240 KB.

## Giving a website mascot an animation

1. Put the static picture in the page as usual: an `<img>` of the app's share still for that rank
   (`assets/iro/<rank>-rest.webp`, `bronze-wave`, `bronze-cheer`, `gold-proud`), with `width`,
   `height` and its normal classes. That picture is the first paint, and the whole experience under
   reduced motion and Save-Data.
2. Add (or reuse) a pack in `blog-engine/iro-motion.json` with the clips it needs, and export.
3. Name the pack on the picture:

```html
<img class="cta-mascot" src="assets/iro/bronze-cheer.webp" alt="Iro the penguin" width="200" height="200"
     data-iro="final" data-iro-pose="cheering" data-iro-enter="victory"
     data-iro-react="cheer" data-iro-react-on=".final .hero-ctas a">
```

| Attribute | Meaning |
|---|---|
| `data-iro="<pack>"` | swap this picture for the rig from `assets/iro/motion/<pack>.json` |
| `data-iro-idle="<clip>"` | the loop underneath everything (default `idle`) |
| `data-iro-pose="<clip>"` | the frame he holds until he has been seen. Bake the same frame the picture shows, so the swap is invisible |
| `data-iro-enter="<clip>"` | played once, the first time he is at least 60% on screen. Without a pose he waits on this clip's first frame |
| `data-iro-after="<clip>"` | a layer that keeps repeating after the entrance (a held state: `power.hold`) |
| `data-iro-delay="<ms>"` | wait this long after he is seen before the entrance |
| `data-iro-fade="<ms>"` | crossfade from the pose into the entrance (default 280) |
| `data-iro-look="<facing clip>"` | his eyes and a hint of his head follow the mouse. Mouse only; he lets go after 3.5 s of stillness |
| `data-iro-react="<clip>"` + `data-iro-react-on="<selector>"` | play the clip when the mouse or the keyboard reaches one of those elements |
| `data-iro-cooldown="<ms>"` | the least time between two reactions (default 6000). A reaction never interrupts another clip |
| `data-iro-defer` | the page mounts this one itself with `IroMotion.mount(img)` (the rank stair does, after its own pop-in) |

The page loads the player after `load`, at idle, and never under reduced motion or Save-Data (see
the "Iro, alive" block in `index.html`). A new page needs the same few lines.

### From script

```js
img.addEventListener('iro:live', function (e) {      // the rig has replaced the picture
  var fig = e.detail;                                 // fig.el is the <svg>
  fig.play('cheer');                                  // a one-shot; returns a Promise
  fig.layer('walk', w, phase).layer('walk.right', w * ux);   // weighted layers
  fig.fire('arrive.right');                           // a one-shot layer
  fig.loop('power.hold');                             // a layer that repeats
  fig.idleWeight(0.45);                               // quieten the idle (the app does mid-stride)
});
```

Also: `fig.setBase(clip)`, `fig.playing()`, `fig.has(clip)`, `fig.claim()` (take the stage after the
visitor did something with this figure), `fig.hooks` (per-frame callbacks), `fig.destroy()`.
`IroMotion.ready(img)` resolves with the figure; `IroMotion.figures` lists the live ones. The
academy map in `index.html` is the worked example: it turns distance walked into stride phase with
the app's own pace and stride numbers (`lib/trainingGrounds` `TRAIN_WALK`).

### What the player guarantees

- **Static first.** The picture paints first and stays in the page (hidden) under the rig. If the
  pack fails to load the picture stays and gets the class `iro-static`.
- **No layout shift.** The rig takes the picture's classes, inline style, `width` and `height`, and
  mirrors later class changes (a scroll reveal). Style the mascot by class, not by `img.` selectors,
  and give `svg.iro-live` whatever the `img` got from an element selector. Measured: every swap on
  the homepage lands on the identical box.
- **Scroll reveals need one line of care.** Once the rig replaces a picture, the picture is hidden,
  and a hidden element never intersects. A page that fades elements in with an IntersectionObserver
  must watch the rig in the picture's place when `iro:live` fires (see "reveal on scroll" in
  `index.html`). Without that, a mascot that is swapped before it scrolls into view stays invisible.
- **One actor at a time.** Only the figure nearest the middle of the screen runs; the rest hold
  still. Nothing runs off screen or in a hidden tab, and the loop stops when nothing is moving.
- **No CSS bob on a live rig.** The old bob and float animations apply only to `.iro-static`.
- **Reduced motion and Save-Data** get the pictures and nothing else: the player is not fetched.
  Turning reduced motion on while the page is open puts the pictures back.

## Identity check

```bash
node blog-engine/export-iro-motion.mjs <Kiro-App checkout> --check --frames /tmp/iro-ref
```

```bash
node blog-engine/tools/check-iro-motion.mjs /tmp/iro-ref
```

For sampled frames of every clip it rasterises the app's own QA renderer's SVG and the website
player holding the same frame, at 480 px, and counts the pixels that differ. It covers full clips
with their stage moves and effects, the rank ascension (frames where one rank stands alone), and
the layered clips summed the way the page sums them, against the app's own composition. It exits 1
over 0.4% of pixels. Current result: 159 frames, worst 0.123% (anti-aliasing). Needs playwright.
Run it after every export. `--packs DIR` checks packs written with `--out`.

## Adding a performance later

1. `--list`, pick an id that says `yes`.
2. Add a clip to a pack in `iro-motion.json` (`{ "type": "lab", "id": "celChampionSpin" }`), or a new
   pack for a new placement.
3. Export, run the identity check.
4. Reference the clip from the markup (`data-iro-enter`, `data-iro-react`) or from script.

No change to the exporter or the player is needed for any of the 80.

## Where Iro is live on the homepage

| Placement | Pack | What he does |
|---|---|---|
| Hero | `hero` | waves once, then idles; follows the mouse; a short cheer when a hero CTA is hovered or focused |
| Academy map | `academy` | walks between buildings in step with the distance, hops on arrival, looks at the building |
| Rank ladder (top step) | `ranks` | the app's rank ascension, bronze up to Iridescent, once |
| Pricing, Pro card | `pro` | Charged Ascension (`proLaunchAscension`), then holds the charged state |
| Final CTA | `final` | victory jump (`celVictoryJump`), then idles; a short cheer on CTA hover |
