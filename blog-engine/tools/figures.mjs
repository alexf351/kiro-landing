#!/usr/bin/env node
// In-article figures: comparison cards, fact sheets and decision charts that
// sit inside a post's body (not the cover). Each figure is a small HTML
// fragment in blog-engine/figures/<name>.html, rendered with headless Chromium
// in the site's fonts and colours to assets/figures/<name>.png (+ .webp).
//
//   node blog-engine/tools/figures.mjs                 # every figure
//   node blog-engine/tools/figures.mjs skilario-facts  # one figure
//
// Uses the same browser setup as branded-covers.mjs (COVER_DEPS or
// CHROME_PATH). Figures are 1200px wide and as tall as their content.
// Put only facts the post itself states and sources: a figure is read and
// shared on its own, so it carries no claim the text does not back up.
//
// Embed in a post section like this (alt text describes what the figure says):
//   <figure class="fig"><picture><source type="image/webp" srcset="/assets/figures/x.webp"/>
//   <img src="/assets/figures/x.png" alt="..." width="1200" height="H" loading="lazy" decoding="async"/>
//   </picture><figcaption>...</figcaption></figure>

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ENGINE = path.resolve(__dirname, '..');
const ROOT = path.resolve(ENGINE, '..');
const SRC = path.join(ENGINE, 'figures');
const OUT = path.join(ROOT, 'assets/figures');
const FONTS = path.join(ROOT, 'assets/fonts');
const ICON = path.join(ROOT, 'assets/kiro-app-icon-512.png');

const font = (fam, file, w) =>
  `@font-face{font-family:'${fam}';font-weight:${w};src:url('${pathToFileURL(path.join(FONTS, file)).href}') format('woff2')}`;
const FONT_CSS = [
  font('Geist', 'geist-v5-latin.woff2', '400 900'),
  font('Outfit', 'outfit-v15-latin.woff2', '400 800'),
  font('JetBrains Mono', 'jetbrains-mono-v24-latin.woff2', '400 700'),
].join('\n');

const BASE_CSS = `${FONT_CSS}
*{box-sizing:border-box}html,body{margin:0;background:#0A0E1A}
body{width:1200px;font-family:Outfit,sans-serif;color:#E6ECF8;-webkit-font-smoothing:antialiased}
.fig{position:relative;width:1200px;padding:56px 64px 48px;background:radial-gradient(circle at 12% 0%,rgba(0,229,255,.14),transparent 520px),radial-gradient(circle at 92% 8%,rgba(255,206,74,.07),transparent 460px),#0A0E1A;overflow:hidden}
.fig::before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px);background-size:40px 40px;pointer-events:none}
.fig>*{position:relative}
.eyebrow{font-family:'JetBrains Mono',monospace;color:#00E5FF;letter-spacing:.16em;text-transform:uppercase;font-size:20px;font-weight:700;margin:0 0 14px;display:flex;align-items:center;gap:12px}
.eyebrow::before{content:"";width:36px;height:4px;border-radius:2px;background:#00E5FF}
h1{font-family:Geist,sans-serif;font-size:50px;line-height:1.08;letter-spacing:-.03em;margin:0 0 10px;color:#fff;font-weight:800}
.sub{font-size:24px;color:#AAB4D4;margin:0 0 30px;line-height:1.4}
.foot{display:flex;justify-content:space-between;align-items:center;margin-top:34px;padding-top:20px;border-top:1px solid rgba(255,255,255,.08);font-family:'JetBrains Mono',monospace;font-size:17px;color:#7A87A8}
.foot .brand{display:flex;align-items:center;gap:10px;color:#C9D2EA;font-weight:700}
.foot img{width:30px;height:30px;border-radius:8px}
.mono{font-family:'JetBrains Mono',monospace}
.cyan{color:#00E5FF}.gold{color:#FFCE4A}.red{color:#FF7A7A}.green{color:#5BE3A3}.muted{color:#8B95B0}
.card{background:rgba(20,27,45,.82);border:1px solid rgba(255,255,255,.09);border-radius:22px;padding:24px 28px}
`;

const footer = (src) =>
  `<div class="foot"><span class="brand"><img src="${pathToFileURL(ICON).href}" alt="">tryiro.com</span><span>${src}</span></div>`;

async function browser() {
  const base = process.env.COVER_DEPS ? path.resolve(process.env.COVER_DEPS.replace(/^~/, os.homedir())) : ROOT;
  const req = createRequire(path.join(base, 'package.json'));
  const puppeteer = req('puppeteer-core');
  let executablePath = process.env.CHROME_PATH;
  let launchArgs = ['--no-sandbox', '--font-render-hinting=none', '--allow-file-access-from-files'];
  if (!executablePath) {
    const chromium = req('@sparticuz/chromium');
    executablePath = await chromium.executablePath();
    launchArgs = [...chromium.args, '--font-render-hinting=none', '--allow-file-access-from-files'];
  }
  return puppeteer.launch({ executablePath, args: launchArgs, headless: true, defaultViewport: { width: 1200, height: 800, deviceScaleFactor: 1 } });
}

// Flat graphics compress well to a 256-colour palette; WebP is served first.
function compress(png) {
  const py = [
    'import sys',
    'from PIL import Image',
    'p = sys.argv[1]',
    'im = Image.open(p).convert("RGB")',
    'im.save(p[:-4] + ".webp", "WEBP", quality=86, method=6)',
    'im.quantize(colors=256, method=Image.Quantize.MEDIANCUT, kmeans=3, dither=Image.Dither.FLOYDSTEINBERG).save(p, optimize=True)',
  ].join('\n');
  const r = spawnSync('python3', ['-c', py, png], { encoding: 'utf8' });
  if (r.status !== 0) console.log(`  (could not compress ${path.basename(png)}; needs python3 + Pillow)`);
}

const names = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const all = fs.readdirSync(SRC).filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5));
const todo = names.length ? names : all;
fs.mkdirSync(OUT, { recursive: true });

const b = await browser();
try {
  for (const name of todo) {
    const raw = fs.readFileSync(path.join(SRC, `${name}.html`), 'utf8');
    // A figure file may start with <!-- source: ... --> for the footer credit line.
    const srcLine = (raw.match(/<!--\s*source:\s*([\s\S]*?)-->/) || [])[1]?.trim() || '';
    const body = raw.replace(/<!--[\s\S]*?-->/g, '');
    const doc = `<!doctype html><html><head><meta charset="utf-8"><style>${BASE_CSS}</style></head><body><div class="fig">${body}${footer(srcLine)}</div></body></html>`;
    // Load from a file:// URL so the local fonts and icon resolve.
    const tmp = path.join(os.tmpdir(), `iro-figure-${name}.html`);
    fs.writeFileSync(tmp, doc);
    const page = await b.newPage();
    await page.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const el = await page.$('.fig');
    const box = await el.boundingBox();
    const out = path.join(OUT, `${name}.png`);
    await el.screenshot({ path: out, type: 'png' });
    await page.close();
    fs.rmSync(tmp, { force: true });
    compress(out);
    const kb = (f) => Math.round(fs.statSync(f).size / 1024);
    console.log(`  ${name}  1200x${Math.round(box.height)}  png ${kb(out)} KB, webp ${kb(out.slice(0, -4) + '.webp')} KB`);
  }
} finally {
  await b.close();
}
