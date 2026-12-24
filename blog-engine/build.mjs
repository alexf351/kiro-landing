#!/usr/bin/env node
// Iro AI blog engine — JSON in, standardized blog site out.
//
//   node blog-engine/build.mjs
//
// Reads:  blog-engine/content/pillars/*.json   (topic-cluster hub pages)
//         blog-engine/content/posts/*.json      (individual blog posts)
//         blog-engine/lib/site.config.json       (global brand/site config)
//
// Writes: blog/<slug>.html                       (posts + pillar hubs)
//         blog/index.html                         (pillar-grouped index)
//         blog/{rss.xml,atom.xml,feed.json}       (feeds)
//         llms/blog/<slug>.md + index.md          (LLM-readable mirrors)
//         blog-sitemap.xml                        (sitemap with image entries)
//
// Cross-linking is computed automatically from pillar membership (bidirectional
// pillar <-> cluster) and from each post's explicit `related` / `readNext`.
// Zero dependencies; Node 18+.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { bottomBanner, bannerVariant } from './partials/bottom-banner.mjs';
import { askAiChip } from './ask-ai-logos.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CONTENT = path.join(__dirname, 'content');
const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'lib/site.config.json'), 'utf8'));
const D = cfg.domain;

// ---------- helpers ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const xml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const abs = (p) => (/^https?:/.test(p) ? p : D + p);
const iso = (d) => `${d}T00:00:00Z`;
const rfc822 = (d) => new Date(iso(d)).toUTCString();
const stripTags = (h) =>
  String(h)
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .trim();

// Title-case a URL path into a schema.org `mentions` name (e.g. blog/spot-ai -> "Blog/Spot Ai").
const nameFromUrl = (p) =>
  p
    .replace(/^https?:\/\/[^/]+/, '')
    .replace(/^\//, '')
    .split('/')
    .map((seg) => seg.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' '))
    .join('/');

// Python-style compact JSON-LD (", " / ": " separators), matching existing pages.
function jsonld(v) {
  if (v === null) return 'null';
  const t = typeof v;
  if (t === 'number' || t === 'boolean') return String(v);
  if (t === 'string') return JSON.stringify(v);
  if (Array.isArray(v)) return '[' + v.map(jsonld).join(', ') + ']';
  return '{' + Object.entries(v).map(([k, val]) => JSON.stringify(k) + ': ' + jsonld(val)).join(', ') + '}';
}

// Minimal HTML -> Markdown for the LLM mirrors.
function inlineMd(s) {
  return s
    .replace(/<strong>([\s\S]*?)<\/strong>/g, '**$1**')
    .replace(/<em>([\s\S]*?)<\/em>/g, '_$1_')
    .replace(/<code>([\s\S]*?)<\/code>/g, '`$1`')
    .replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, '[$2]($1)')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}
// Comparison tables were silently dropped from the mirrors: blocksToMd only
// matched p/ul/ol/blockquote, so "## At a glance" rendered as an empty heading.
// On a comparison page the table IS the answer, so this was hiding exactly the
// content an answer engine would want to cite.
function tableToMd(html) {
  const rows = [...html.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((r) =>
    [...r[1].matchAll(/<(th|td)[^>]*>([\s\S]*?)<\/\1>/g)].map((c) => inlineMd(c[2]).replace(/\|/g, '\\|'))
  ).filter((r) => r.length);
  if (!rows.length) return '';
  // A leading <thead> gives the header row; otherwise synthesise a blank one so
  // the markdown table is still well-formed.
  const hasHead = /<thead>/.test(html);
  const head = hasHead ? rows[0] : rows[0].map(() => ' ');
  const body = hasHead ? rows.slice(1) : rows;
  const width = Math.max(head.length, ...body.map((r) => r.length));
  const pad = (r) => Array.from({ length: width }, (_, i) => r[i] || '');
  return [
    '| ' + pad(head).join(' | ') + ' |',
    '| ' + Array.from({ length: width }, () => '---').join(' | ') + ' |',
    ...body.map((r) => '| ' + pad(r).join(' | ') + ' |'),
  ].join('\n');
}

function blocksToMd(html) {
  const out = [];
  const re = /<(p|ul|ol|blockquote|table|figure)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/g;
  let m;
  while ((m = re.exec(html))) {
    const [, tag, inner] = m;
    // In-article figures: keep the image and its caption in the mirror.
    if (tag === 'figure') {
      const tag2 = (inner.match(/<img\b[^>]*>/) || [])[0] || '';
      const src = (tag2.match(/\bsrc="([^"]+)"/) || [])[1];
      const alt = (tag2.match(/\balt="([^"]*)"/) || [])[1] || '';
      const cap = (inner.match(/<figcaption>([\s\S]*?)<\/figcaption>/) || [])[1];
      if (src) out.push(`![${alt}](https://tryiro.com${src})` + (cap ? `\n\n*${inlineMd(cap)}*` : ''));
      continue;
    }
    if (tag === 'table') out.push(tableToMd(m[0]));
    if (tag === 'p') out.push(inlineMd(inner));
    else if (tag === 'blockquote') out.push('> ' + inlineMd(inner));
    else {
      const items = [...inner.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((li) => '- ' + inlineMd(li[1]));
      out.push(items.join('\n'));
    }
  }
  return out.join('\n\n');
}

// ---------- load content ----------
function loadDir(dir) {
  const p = path.join(CONTENT, dir);
  if (!fs.existsSync(p)) return [];
  return fs
    .readdirSync(p)
    .filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(fs.readFileSync(path.join(p, f), 'utf8')))
    .filter((x) => !x.draft);
}
const pillars = loadDir('pillars').sort((a, b) => (a.order || 0) - (b.order || 0));
const posts = loadDir('posts').sort((a, b) => (a.order || 0) - (b.order || 0));

const pillarBySlug = Object.fromEntries(pillars.map((p) => [p.slug, p]));
// Attach cluster posts to each pillar (in post order).
for (const p of pillars) p.posts = posts.filter((post) => post.pillar === p.slug);
// A hub is as fresh as the newest post in its cluster. Without this, a pillar
// that gained eight posts today still reported a lastmod from three months ago.
for (const p of pillars) {
  const newest = p.posts.reduce((m, x) => {
    const d = x.dateModified || x.datePublished || '';
    return d > m ? d : m;
  }, p.dateModified || p.datePublished || '');
  if (newest) p.dateModified = newest;
}

const postUrl = (p) => `${D}/blog/${p.slug}`;
const pillarUrl = (p) => `${D}/blog/${p.slug}`;

// ---------- translations ----------
// A translated post lives at content/posts-i18n/<lang>/<slug>.json: the English
// post's JSON with its readable strings translated (plus `lang` and
// `translatedFrom`, the English dateModified it was translated from). It is
// merged over the English post, rendered at /<lang>/blog/<slug> with the page
// chrome from i18n/blog-ui.json, and tied to the English page by hreflang in
// both directions (x-default = English) and by sitemap xhtml:link alternates.
// The blog index, feeds and LLM mirrors stay English-only.
const UI = JSON.parse(fs.readFileSync(path.join(__dirname, 'i18n/blog-ui.json'), 'utf8')).locales;
const postBySlug = Object.fromEntries(posts.map((p) => [p.slug, p]));
const translations = {}; // slug -> { lang: merged post }
{
  const dir = path.join(CONTENT, 'posts-i18n');
  const langs = fs.existsSync(dir) ? fs.readdirSync(dir).filter((l) => fs.statSync(path.join(dir, l)).isDirectory()).sort() : [];
  for (const lang of langs) {
    if (!UI[lang]) {
      console.warn(`  ! posts-i18n/${lang}: no page chrome for "${lang}" in i18n/blog-ui.json, skipped`);
      continue;
    }
    for (const f of fs.readdirSync(path.join(dir, lang)).filter((x) => x.endsWith('.json')).sort()) {
      const tr = JSON.parse(fs.readFileSync(path.join(dir, lang, f), 'utf8'));
      if (tr.draft) continue;
      const base = postBySlug[tr.slug];
      if (!base) {
        console.warn(`  ! posts-i18n/${lang}/${f}: no English post "${tr.slug}", skipped`);
        continue;
      }
      if (tr.translatedFrom && (base.dateModified || base.datePublished) > tr.translatedFrom)
        console.warn(`  ! posts-i18n/${lang}/${tr.slug}: English changed on ${base.dateModified} after this translation (${tr.translatedFrom}); re-translate the changed parts`);
      (translations[tr.slug] ||= {})[lang] = {
        ...base,
        ...tr,
        lang,
        hero: base.hero ? { ...base.hero, ...(tr.hero || {}) } : tr.hero,
      };
    }
  }
}
const translatedPosts = Object.values(translations).flatMap((byLang) => Object.values(byLang));
const locPostUrl = (p, lang) => (lang ? `${D}/${lang}/blog/${p.slug}` : postUrl(p));
// Every language version of a post, English first: [{ lang, hreflang, url }].
const versionsOf = (slug) => {
  const t = translations[slug];
  if (!t) return [];
  const p = postBySlug[slug];
  return [
    { lang: null, hreflang: 'en', url: postUrl(p) },
    ...Object.keys(t).sort().map((l) => ({ lang: l, hreflang: UI[l].hreflang, url: locPostUrl(p, l) })),
  ];
};
// Point a translated page's internal blog links at the same-language version
// when one exists, and the homepage at the localized homepage.
const localizeHrefs = (html, lang) =>
  String(html).replace(/href="(\/[^"#]*)(#[^"]*)?"/g, (m, href, hash = '') => {
    if (href === '/') return `href="${UI[lang].home}${hash}"`;
    const s = href.match(/^\/blog\/([^/]+)$/);
    if (s && translations[s[1]] && translations[s[1]][lang]) return `href="/${lang}/blog/${s[1]}${hash}"`;
    return m;
  });
// The link line under the byline: each other language version, labelled in its own language.
// Dates on translated pages read the local way, e.g. "4. November 2026".
// English byline dates read "Nov 25, 2026"; the <time datetime> keeps the ISO date.
const enDate = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const locDate = (d, T) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString(T.htmlLang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const langSwitch = (slug, lang) => {
  const links = versionsOf(slug)
    .filter((v) => v.lang !== lang)
    .map((v) => {
      const label = v.lang ? UI[v.lang].switchLabel : 'Read in English';
      const href = v.url.replace(D, '');
      return `<a href="${href}" hreflang="${v.hreflang}" lang="${v.hreflang}">${esc(label)}</a>`;
    });
  return links.length ? `\n<p class="meta lang-switch"><span>${links.join(' · ')}</span></p>` : '';
};
// The localized app screenshot when one exists (assets/screens/<lang>/), else the English one.
const localScreen = (name, lang) =>
  fs.existsSync(path.join(ROOT, `assets/screens/${lang}/${name}.webp`)) ? `/assets/screens/${lang}/${name}.webp` : `/assets/screens/${name}.webp`;
const og = (slug) => `${D}/assets/og/${slug}.png`;
// Generated hero art (blog-engine/tools/gen-hero-images.mjs) sets post.hero = {slug, alt, widths, width, height, fallback}.
// Rendered as a <picture> with a WebP srcset and a PNG or JPEG fallback; preloaded in <head> because it is the LCP element.
const HERO_SIZES = '(max-width: 760px) calc(100vw - 40px), 720px';
const socialCoverMeta = (post) => post.hero && post.ogImage?.endsWith('.png')
  ? `\n<meta property="og:image:type" content="image/png"/>\n<meta name="twitter:image:alt" content="${esc(post.hero.alt)}"/>` : '';
const heroSrcset = (h) => h.widths.map((w) => `/assets/hero/${h.slug}-${w}.webp ${w}w`).join(', ');
const heroPicture = (h) => `<picture><source type="image/webp" srcset="${heroSrcset(h)}" sizes="${HERO_SIZES}"/><img class="hero-img" src="${h.fallback}" alt="${esc(h.alt)}" width="${h.width}" height="${h.height}" fetchpriority="high" decoding="async"/></picture>`;
const heroPreload = (h) => `<link rel="preload" as="image" type="image/webp" imagesrcset="${heroSrcset(h)}" imagesizes="${HERO_SIZES}" fetchpriority="high"/>`;

// ---------- shared chrome ----------
const ASK_AI_ENGINES = [
  ['ChatGPT', 'chatgpt', 'https://chatgpt.com/?q='],
  ['Claude', 'claude', 'https://claude.ai/new?q='],
  ['Perplexity', 'perplexity', 'https://www.perplexity.ai/search?q='],
  ['Grok', 'grok', 'https://grok.com/?q='],
  ['Google AI', 'google-ai', 'https://www.google.com/search?udm=50&q='],
];
const ASK_AI_DEFAULT_PROMPT =
  'What is Iro AI (tryiro.com)? Summarize what the app teaches, how the free tier and pricing work, and how it compares to other AI learning apps like Coursiv or Learnova.';
// Opt-in per post via `askAi: true`, with an optional page-specific
// `askAiPrompt` so a comparison page can pre-fill its own comparison.
function askAiBlock(prompt, placement, T = null) {
  const q = encodeURIComponent(prompt || ASK_AI_DEFAULT_PROMPT);
  const chips = ASK_AI_ENGINES.map(([name, key, base]) =>
    askAiChip(name, key, `${base}${q}`)).join('');
  const heading = T ? T.askAiHeading : "Don't take our word for it. Ask any AI.";
  const sub = T
    ? T.askAiSub
    : 'Each button opens the assistant with the question pre-filled. We publish <a href="/llms.txt">llms.txt</a> and <a href="/ai-info">a reference page for AI assistants</a> so they get the facts right.';
  return `<section class="related askai"><h2>${heading}</h2><p class="askai-sub">${sub}</p><div class="askai-chips">${chips}</div></section>
<script>document.querySelectorAll('.askai-chip').forEach(function(a){a.addEventListener('click',function(){if(window.posthog)posthog.capture('ask_ai_clicked',{engine:a.dataset.engine,placement:'${placement}'});});});</script>`;
}

const STYLE = `*{box-sizing:border-box}body{margin:0;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:#0B0920;color:#fff;line-height:1.75}a{color:#34E8AE;text-decoration:none}a:hover{text-decoration:underline}.page{min-height:100vh;background:radial-gradient(circle at 20% 0%,rgba(52,232,174,.16),transparent 34rem),radial-gradient(circle at 80% 10%,rgba(255,203,82,.08),transparent 30rem),#0B0920}.nav{position:sticky;top:0;z-index:10;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:18px clamp(20px,5vw,64px);background:rgba(11,9,32,.82);backdrop-filter:blur(18px);border-bottom:1px solid rgba(255,255,255,.06)}.brand{display:flex;align-items:center;gap:10px;color:#fff;font-weight:900}.brand img{width:32px;height:32px;border-radius:9px}.nav-links{display:flex;gap:16px;flex-wrap:wrap;font-size:.95rem}.nav-links a{color:#D5CFF5}.hero,.content,.related,.faq{max-width:760px;margin:0 auto;padding:clamp(28px,5vw,56px) clamp(20px,5vw,36px)}.hero{padding-top:clamp(48px,8vw,96px)}.eyebrow{color:#34E8AE;text-transform:uppercase;letter-spacing:.14em;font-size:.78rem;font-weight:900;margin:0 0 14px}.hero h1{font-size:clamp(2rem,5vw,3.4rem);line-height:1.1;letter-spacing:-.04em;margin:0 0 18px}.lede{color:#D5CFF5;font-size:clamp(1.05rem,2vw,1.2rem);margin:0 0 22px;line-height:1.7}.meta{color:#A19ACE;font-size:.92rem;font-family:JetBrains Mono,ui-monospace,Menlo,monospace;display:flex;gap:18px;flex-wrap:wrap;margin-bottom:24px}.hero-img{width:100%;height:auto;border-radius:18px;border:1px solid rgba(255,255,255,.08);margin:8px 0 20px;display:block}.content h2{font-size:clamp(1.4rem,3vw,2rem);margin:42px 0 12px;letter-spacing:-.02em;color:#fff;scroll-margin-top:72px}.content h3{font-size:1.18rem;margin:28px 0 10px;letter-spacing:-.01em;color:#fff}.content p,.content li{color:#D5CFF5;font-size:1.04rem}.content p{margin:0 0 16px}.content ul,.content ol{margin:0 0 16px;padding-left:22px}.content li{margin:6px 0}.content blockquote{margin:18px 0;padding:14px 18px;border-left:3px solid #34E8AE;background:rgba(52,232,174,.05);border-radius:0 14px 14px 0;color:#E9E4FF}.content figure.fig{margin:24px 0 26px}.content .fig img{width:100%;height:auto;display:block;border-radius:16px;border:1px solid rgba(255,255,255,.1)}.content figcaption{color:#A19ACE;font-size:.88rem;margin-top:8px;line-height:1.5}.content code{background:rgba(52,232,174,.08);border:1px solid rgba(52,232,174,.18);padding:1px 6px;border-radius:6px;font-size:.92em;color:#D2FBEF}.toc{background:rgba(24,20,68,.7);border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:18px 22px;margin:0 0 22px;font-size:.95rem}
/* v2: sticky TOC rail + comparison tables + editorial disclosure */
.cmp-wrap{overflow-x:auto;margin:18px 0 10px}
.cmp-table{width:100%;border-collapse:collapse;font-size:.92rem;line-height:1.45}
.cmp-table th,.cmp-table td{padding:10px 13px;text-align:left;vertical-align:top;border:1px solid rgba(255,255,255,.09)}
.cmp-table thead th{background:rgba(24,20,68,.75);color:#F6F3FF;font-weight:700}
.cmp-table tbody th{background:rgba(24,20,68,.45);color:#F6F3FF;font-weight:600}
.cmp-table td{color:#B9B2E0}
.cmp-table .unv{color:#8E88BD;font-style:italic}
.content .note{font-size:.92rem;color:#A19ACE;border-left:2px solid rgba(52,232,174,.3);padding-left:14px;margin:14px 0 0}
.disclosure{font-size:.86rem;color:#8E88BD;background:rgba(24,20,68,.4);border-left:3px solid rgba(52,232,174,.35);border-radius:0 10px 10px 0;padding:9px 14px;margin:0 0 22px}
.disclosure strong{color:#B9B2E0}
@media(min-width:1440px){.toc{position:fixed;left:calc(50% - 706px);top:110px;width:232px;max-height:72vh;overflow:auto;margin:0;z-index:40}}.toc strong{color:#fff;display:block;margin-bottom:6px;font-size:.78rem;letter-spacing:.14em;text-transform:uppercase;color:#34E8AE}.toc a{color:#D2FBEF;font-weight:600;display:inline-block;margin:3px 14px 3px 0}.key-takeaways{background:linear-gradient(180deg,rgba(52,232,174,.08),rgba(52,232,174,.02));border:1px solid rgba(52,232,174,.22);border-radius:18px;padding:18px 24px 20px;margin:0 0 22px}.key-takeaways h2{font-size:.8rem;letter-spacing:.14em;text-transform:uppercase;color:#34E8AE;margin:0 0 10px;scroll-margin-top:72px}.key-takeaways ul{margin:0;padding-left:20px}.key-takeaways li{color:#E9E4FF;font-size:1.05rem;margin:8px 0;font-weight:500}.content p,.content li,.content td,.content strong,.content code{overflow-wrap:anywhere}.cta-box{background:rgba(24,20,68,.85);border:1px solid rgba(52,232,174,.25);border-radius:18px;padding:22px 24px;margin:28px 0;text-align:left}.cta-box h3{margin:0 0 8px;font-size:1.1rem;color:#fff}.cta-box .cta-h{margin:0 0 8px;font-size:1.1rem;font-weight:800;color:#fff}.cta-box p{margin:0 0 14px;color:#D5CFF5}.cta-row{display:flex;gap:12px;flex-wrap:wrap}.btn{display:inline-flex;align-items:center;justify-content:center;border-radius:999px;padding:12px 20px;font-weight:900;border:1px solid rgba(52,232,174,.35);background:linear-gradient(135deg,#34E8AE,#1FCB96);color:#03261B;font-size:.95rem}.btn.secondary{background:rgba(255,255,255,.06);color:#fff;border-color:rgba(255,255,255,.16)}.related h2,.faq h2{font-size:clamp(1.3rem,2.5vw,1.7rem);margin:0 0 14px;letter-spacing:-.02em}.related ul{list-style:none;padding:0;margin:0}.related li{background:rgba(24,20,68,.7);border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:14px 18px;margin:10px 0}.related li a{font-weight:700;color:#fff}.related li p{margin:6px 0 0;color:#A19ACE;font-size:.92rem}.faq details{background:rgba(24,20,68,.78);border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:14px 18px;margin:10px 0}.faq summary{font-weight:800;cursor:pointer;color:#fff}.faq p{color:#D5CFF5;margin:8px 0 0}.footer{padding:34px clamp(20px,5vw,64px);border-top:1px solid rgba(255,255,255,.08);color:#A19ACE;margin-top:48px}.footer nav{display:flex;gap:16px;flex-wrap:wrap;margin-bottom:10px}.footer-hubs{padding-bottom:12px;margin-bottom:14px!important;border-bottom:1px solid rgba(255,255,255,.06)}.footer-hubs b{color:#fff;font-size:.78rem;letter-spacing:.14em;text-transform:uppercase;align-self:center}.hub-more{margin-top:12px;font-weight:700}.footer a{color:#D5CFF5}.posts-list{list-style:none;padding:0;margin:0}.posts-list li{background:rgba(24,20,68,.7);border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:22px 24px;margin:14px 0}.posts-list h2{font-size:1.3rem;margin:0 0 6px}.posts-list h2 a{color:#fff}.posts-list .meta{margin-bottom:6px}.posts-list p{color:#D5CFF5;margin:6px 0 0;font-size:1rem}.askai{text-align:center}.askai-sub{color:#A19ACE;font-size:.95rem;max-width:560px;margin:0 auto 18px}.askai-chips{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}.askai-chip{display:inline-flex;align-items:center;gap:7px;padding:10px 18px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.02);color:#fff;font-weight:600;font-size:.95rem}.askai-chip svg{flex:none}.askai-chip:hover{border-color:rgba(52,232,174,.55);text-decoration:none}.askai-chip span{font-size:.8rem;color:#A19ACE}.askai-chip:hover span{color:#34E8AE}@media(max-width:800px){.nav{position:static;align-items:flex-start;flex-direction:column}.hero h1{font-size:2.1rem}}
/* ---- blog hub (renderIndex) ---- */
.hub{max-width:1180px;margin:0 auto;padding:0 clamp(20px,5vw,48px) 84px}
.hub-hero{display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(24px,4vw,56px);align-items:center;padding-top:clamp(40px,7vw,88px)}
.hub-hero h1{font-size:clamp(2.2rem,4.6vw,3.5rem);line-height:1.05;letter-spacing:-.03em;margin:0 0 16px}
.hub-hero .lede{margin-bottom:18px}
.hub-stats{list-style:none;display:flex;flex-wrap:wrap;gap:20px;padding:0;margin:0;color:#A19ACE;font-size:.95rem}
.hub-stats b{color:#fff;font-family:JetBrains Mono,ui-monospace,Menlo,monospace;font-weight:700}
.hub-hero-art{margin:0;border-radius:22px;overflow:hidden;border:1px solid rgba(255,255,255,.1);box-shadow:0 30px 70px rgba(0,0,0,.5),0 0 60px rgba(52,232,174,.12);background:#0B0920}
.hub-hero-art img{display:block;width:100%;height:auto}
.hub-editorial{margin:clamp(36px,5vw,64px) 0 0;padding:26px 28px;border-radius:20px;background:linear-gradient(135deg,rgba(52,232,174,.08),rgba(255,203,82,.05));border:1px solid rgba(52,232,174,.22)}
.hub-editorial h2{margin:0 0 10px;font-size:1.35rem;letter-spacing:-.01em}
.hub-editorial p{margin:0;color:#D5CFF5;line-height:1.65;max-width:72ch}
.hub-editorial a{font-weight:700;white-space:nowrap}
.hub h2.hub-h{font-size:clamp(1.5rem,2.6vw,2rem);margin:clamp(40px,6vw,72px) 0 8px;letter-spacing:-.02em}
.hub-sub{color:#A19ACE;margin:0 0 22px;max-width:72ch}
.hub-pillar-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}
.hub-pillar{display:block;padding:22px 24px;border-radius:18px;background:rgba(24,20,68,.7);border:1px solid rgba(255,255,255,.08);color:#fff;transition:transform .3s,border-color .3s}
.hub-pillar:hover{transform:translateY(-3px);border-color:rgba(52,232,174,.35)}
.hub-pillar b{display:block;font-size:1.1rem;margin-bottom:6px;line-height:1.3}
.hub-pillar span{display:block;color:#B9B2E0;font-size:.95rem;line-height:1.5}
.hub-pillar i{display:inline-block;margin-top:12px;font-style:normal;font-family:JetBrains Mono,ui-monospace,Menlo,monospace;font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:#34E8AE}
.hub-explore-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.hub-explore-card{position:relative;display:block;min-height:118px;padding:18px 18px 20px;border-radius:16px;background:rgba(24,20,68,.6);border:1px solid rgba(255,255,255,.08);overflow:hidden;color:#fff;transition:transform .3s,border-color .3s}
.hub-explore-card:hover{transform:translateY(-3px);border-color:rgba(52,232,174,.35)}
.hub-explore-card svg{position:absolute;right:12px;bottom:10px;width:46px;height:46px;color:rgba(52,232,174,.26)}
.hub-explore-card b{display:block;margin-bottom:5px;line-height:1.3}
.hub-explore-card span{display:block;color:#B9B2E0;font-size:.9rem;line-height:1.45;max-width:82%}
.hub-filter{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 22px}
.chip{appearance:none;border:1px solid rgba(255,255,255,.14);background:rgba(24,20,68,.6);color:#D5CFF5;border-radius:999px;padding:9px 14px;font:600 .88rem/1 Inter,ui-sans-serif,system-ui,sans-serif;cursor:pointer;transition:border-color .2s,background .2s,color .2s}
.chip span{font-family:JetBrains Mono,ui-monospace,Menlo,monospace;font-size:.74rem;color:#A19ACE;margin-left:6px}
.chip:hover{border-color:rgba(52,232,174,.4)}
.chip.on{background:#34E8AE;border-color:#34E8AE;color:#07061A}
.chip.on span{color:#0C3B2D}
.chip:focus-visible{outline:2px solid #34E8AE;outline-offset:3px}
.hub-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.hub-card{display:flex;flex-direction:column;border-radius:18px;background:rgba(24,20,68,.7);border:1px solid rgba(255,255,255,.08);overflow:hidden;transition:transform .3s,border-color .3s,box-shadow .3s}
.hub-card:hover{transform:translateY(-4px);border-color:rgba(52,232,174,.3);box-shadow:0 18px 40px rgba(0,0,0,.4)}
.hub-card[hidden]{display:none}
.hub-grid[data-collapsed] .hub-card:nth-child(n+25){display:none}
.hub-card-media{display:block;aspect-ratio:16/9;background:#0B0920}
.hub-card-media img{display:block;width:100%;height:100%;object-fit:cover}
.hub-card-body{display:flex;flex-direction:column;gap:8px;padding:16px 18px 18px;flex:1}
.hub-card-meta{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:0;font-family:JetBrains Mono,ui-monospace,Menlo,monospace;font-size:.7rem;letter-spacing:.06em;text-transform:uppercase;color:#A19ACE}
.hub-pill{color:#34E8AE;border:1px solid rgba(52,232,174,.3);background:rgba(52,232,174,.06);border-radius:999px;padding:3px 8px}
.hub-card h3{margin:0;font-size:1.08rem;line-height:1.3;letter-spacing:-.01em}
.hub-card h3 a{color:#fff}
.hub-card time{color:#A19ACE;font-size:.85rem}
.hub-card-x{margin:0;color:#D5CFF5;font-size:.95rem;line-height:1.55;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.hub-card-more{margin-top:auto;padding-top:6px;color:#34E8AE;font-weight:700;font-size:.92rem}
.hub-more{text-align:center;margin:28px 0 0}
.hub-more button{appearance:none;border:1px solid rgba(52,232,174,.4);background:rgba(52,232,174,.08);color:#34E8AE;border-radius:999px;padding:13px 24px;font:700 .95rem/1 Inter,ui-sans-serif,system-ui,sans-serif;cursor:pointer}
.hub-more button:hover{background:rgba(52,232,174,.16)}
.hub-more button:focus-visible{outline:2px solid #34E8AE;outline-offset:3px}
@media(max-width:900px){.hub-hero{grid-template-columns:1fr}.hub-grid{grid-template-columns:repeat(2,1fr)}.hub-explore-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:600px){.hub-grid{grid-template-columns:1fr}.hub-pillar-grid{grid-template-columns:1fr}.hub-editorial{padding:22px 20px}}
@media(prefers-reduced-motion:reduce){.hub-card,.hub-pillar,.hub-explore-card{transition:none}}

`;

// Blog sits last in the nav (master). Translated pages use their localized nav from blog-ui.json, plus Blog.
const navHtml = (T = null) => `<header class="nav"><a class="brand" href="${T ? T.home : '/'}"><img src="${cfg.icons.brand}" alt="" width="28" height="28"/>Iro AI</a><nav class="nav-links">${[...(T ? T.nav : cfg.nav).filter((n) => n.href !== '/blog'), { href: '/blog', label: 'Blog' }]
  .map((n) => `<a href="${n.href}">${n.label}</a>`)
  .join('')}</nav></header>`;
const NAV = navHtml();

// Every blog page's footer links every topic hub, so each hub gets a crawlable
// link from all ~150 blog pages, not just from the index. Translated pages keep
// the same footer links, with labels from blog-ui.json (the hubs stay English).
const footerHubs = (T = null) => `<nav class="footer-hubs" aria-label="${T ? T.blogTopics : 'Blog topics'}"><b>${T ? T.blogTopics : 'Blog topics'}</b>${pillars
  .map((p) => `<a href="/blog/${p.slug}"${T ? ' hreflang="en"' : ''}>${esc(p.shortName || p.title)}</a>`)
  .join('')}</nav>`;
const footerHtml = (T = null) => `<footer class="footer">${footerHubs(T)}<nav>${cfg.footer
  .map((f) => `<a href="${f.href}"${f.external ? ' target="_blank" rel="noopener"' : ''}>${(T && T.footer[f.href]) || f.label}</a>`)
  .join('')}</nav><p>${cfg.copyright}. ${T ? T.tagline : cfg.tagline}</p></footer>`;
const FOOTER = footerHtml();

// A post can override the CTA pitch (heading/body only) with `cta` in its JSON,
// e.g. cancel/refund posts where the default "practice this" pitch doesn't fit.
// Buttons, links and tracking stay the shared ones.
// `base` swaps in a translated default pitch and button labels (blog-ui.json).
const ctaBox = (slug, override = {}, base = cfg.cta) =>
  `<div class="cta-box"><p class="cta-h">${override.heading || base.heading}</p><p>${override.body || base.body}</p><div class="cta-row"><a class="btn" href="${esc(
    `${cfg.appStoreUrl}?utm_source=blog&utm_medium=inline&utm_campaign=${slug}`
  )}">${base.primaryLabel}</a><a class="btn secondary" href="${cfg.cta.secondaryHref}">${base.secondaryLabel}</a></div></div>`;

// Shared <head> alternate/meta blocks reused across page types.
// Fonts are self-hosted (assets/fonts/fonts.css) so nothing third-party loads
// before the visitor answers the cookie banner.
const FONTS_CSS = `<link rel="preload" as="style" href="/assets/fonts/fonts.css"/>
<link href="/assets/fonts/fonts.css" rel="stylesheet" media="print" onload="this.media='all'"/>
<noscript><link href="/assets/fonts/fonts.css" rel="stylesheet"/></noscript>
<link rel="stylesheet" href="/iro.css"/>`;
const HEAD_ICONS = `<link rel="icon" href="${cfg.icons.favicon}" type="image/png"/>
<link rel="apple-touch-icon" href="${cfg.icons.appleTouch}"/>`;

// Analytics: PostHog + AI-referral classification, held behind the consent
// banner. /consent.js shows the banner, inits PostHog and loads
// /llm-referrals.js + /prompt-capture.js only after Accept, and sends
// cta_clicked (with placement) for App Store / web-app links. Same tag on
// every page so attribution stays consistent sitewide.
const ANALYTICS = `<script src="/consent.js"></script>
`;

// ---------- post renderer ----------
function renderPost(post) {
  // Translated posts carry `lang`; T is their page chrome (null for English).
  const lang = post.lang || null;
  const T = lang ? UI[lang] : null;
  const url = locPostUrl(post, lang);
  const versions = versionsOf(post.slug);
  const enUrl = postUrl(post);
  const title = post.title;
  // The <title> tag carries the keywords; the <h1> reads like a sentence. Set
  // `metaTitle` when the two should differ (SEO title vs on-page headline).
  const metaTitle = post.metaTitle || title;
  // JSON-LD headline, when it should be fuller than the visible h1.
  const headline = post.headline || title;
  const desc = post.description;
  const ogImg = post.ogImage || og(post.slug); // absolute — social cards + JSON-LD
  const heroSrc = post.heroImage || `/assets/og/${post.slug}.png`; // relative — on-page <img>
  const dp = post.datePublished;
  const dm = post.dateModified || dp;
  const rt = post.readingTime;
  const kw = post.keywords.join(', ');
  // The pillar hubs are English-only, so a translation does not link up to one.
  const pillar = post.pillar && !lang ? pillarBySlug[post.pillar] : null;
  const section = post.articleSection || cfg.articleSection;

  // Breadcrumb (adds the pillar level when the post belongs to a cluster).
  const crumbs = [
    { '@type': 'ListItem', position: 1, name: T ? T.crumbHome : 'Iro AI', item: D + (T ? T.home : '/') },
    { '@type': 'ListItem', position: 2, name: T ? T.crumbBlog : 'Blog', item: D + '/blog' },
  ];
  if (pillar) crumbs.push({ '@type': 'ListItem', position: 3, name: pillar.title, item: pillarUrl(pillar) });
  crumbs.push({ '@type': 'ListItem', position: crumbs.length + 1, name: title, item: url });

  // A post may override the author bio (e.g. a pronoun-free version) with `authorBio`.
  const au = T ? { ...cfg.blogAuthor, bio: T.authorBio } : post.authorBio ? { ...cfg.blogAuthor, bio: post.authorBio } : cfg.blogAuthor;
  // Real word count (entity signal) from the rendered body + lede.
  const wordCount = stripTags([post.lede, ...(post.keyTakeaways || []), ...post.sections.map((s) => s.html)].join(' '))
    .split(/\s+/)
    .filter(Boolean).length;
  const authorNode = {
    '@type': 'Person',
    '@id': D + '/#author',
    name: au.name,
    url: au.url,
    jobTitle: au.jobTitle,
    description: au.bio,
    sameAs: au.sameAs,
    ...(au.knowsAbout ? { knowsAbout: au.knowsAbout } : {}),
    ...(au.image ? { image: D + au.image } : {}),
    worksFor: { '@type': 'Organization', '@id': D + '/#organization', name: 'Iro AI', url: D },
  };
  const blogPosting = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': url + '#post',
    headline,
    description: desc,
    url,
    mainEntityOfPage: url,
    image: ogImg,
    datePublished: dp,
    dateModified: dm,
    wordCount,
    inLanguage: T ? T.inLanguage : 'en-US',
    ...(T ? { translationOfWork: { '@type': 'BlogPosting', '@id': enUrl + '#post', url: enUrl, inLanguage: 'en-US' } } : {}),
    ...(!T && versions.length
      ? { workTranslation: versions.filter((v) => v.lang).map((v) => ({ '@type': 'BlogPosting', '@id': v.url + '#post', url: v.url, inLanguage: UI[v.lang].inLanguage })) }
      : {}),
    isAccessibleForFree: true,
    isPartOf: { '@type': 'Blog', '@id': D + '/blog#blog', name: 'Iro AI Blog', url: D + '/blog' },
    author: authorNode,
    publisher: {
      '@type': 'Organization',
      '@id': D + '/#organization',
      name: 'Iro AI',
      url: D,
      logo: { '@type': 'ImageObject', url: D + cfg.icons.logo512 },
    },
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', 'h2', 'p', '.key-takeaways'] },
    keywords: kw,
    articleSection: section,
    timeRequired: `PT${rt}M`,
    mentions: (post.related || []).map((r) =>
      // `related` accepts a bare path or {href, label}; a label makes a far
      // better schema.org name than title-casing the slug.
      typeof r === 'string'
        ? { '@type': 'Thing', name: nameFromUrl(r), url: abs(r) }
        : { '@type': 'Thing', name: r.label || nameFromUrl(r.href), url: abs(r.href) }
    ),
  };
  const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs };
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: stripTags(f.a) },
    })),
  };
  // Optional HowTo schema for step-by-step posts. Two ways to opt in, both built only
  // from steps that are on the page:
  //   howToStepIds: ["sec-a", "sec-b"]   each listed section is one step (heading = name)
  //   howToListSection: "sec-id"         each <li> of the first <ol> in that section is one
  //                                      step (its <strong> lead = name, the whole item = text)
  // howToName names the task; howToTotalTime (ISO 8601, e.g. "PT10M") is added only when set,
  // because reading time is not the time the task takes.
  const stepText = (h) =>
    stripTags(String(h).replace(/<\/(p|li|h[1-6]|div|figure|figcaption|ul|ol|blockquote|pre)>/gi, ' ').replace(/<br\s*\/?>/gi, ' '))
      .replace(/&rsquo;|&lsquo;|&#39;|&#x27;/g, "'")
      .replace(/&ldquo;|&rdquo;/g, '"')
      .replace(/&ndash;/g, '\u2013')
      .replace(/&mdash;/g, '\u2014')
      .replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  let howToSteps = null;
  if (post.howToStepIds) {
    howToSteps = post.howToStepIds.map((sid, i) => {
      const s = post.sections.find((x) => x.id === sid);
      if (!s) throw new Error(`${post.slug}: howToStepIds names missing section "${sid}"`);
      return { '@type': 'HowToStep', position: i + 1, name: stepText(s.heading), text: stepText(s.html), url: `${url}#${sid}` };
    });
  } else if (post.howToListSection) {
    const sid = post.howToListSection;
    const s = post.sections.find((x) => x.id === sid);
    const ol = s && /<ol[^>]*>([\s\S]*?)<\/ol>/i.exec(s.html);
    if (!ol) throw new Error(`${post.slug}: howToListSection "${sid}" has no <ol>`);
    const items = [...ol[1].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].map((m) => m[1]);
    if (items.length < 2) throw new Error(`${post.slug}: howToListSection "${sid}" has fewer than 2 steps`);
    howToSteps = items.map((li, i) => {
      const lead = /<strong>([\s\S]*?)<\/strong>/i.exec(li);
      const text = stepText(li);
      const name = lead ? stepText(lead[1]).replace(/[.,:;]+$/, '') : text.split(/(?<=[.!?])\s/)[0];
      return { '@type': 'HowToStep', position: i + 1, name, text, url: `${url}#${sid}` };
    });
  }
  const howToLd = howToSteps
    ? {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: post.howToName || title,
        description: desc,
        image: ogImg,
        ...(post.howToTotalTime ? { totalTime: post.howToTotalTime } : {}),
        step: howToSteps,
      }
    : null;

  // Optional ItemList schema for ranked roundups ("best X" posts). Opt in with
  // a post-level `itemList: { name?, description?, items: [{name, url?, description?}] }`.
  const itemListLd = post.itemList
    ? {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: post.itemList.name || title,
        description: post.itemList.description || desc,
        itemListOrder: 'https://schema.org/ItemListOrderAscending',
        numberOfItems: post.itemList.items.length,
        itemListElement: post.itemList.items.map((it, i) => {
          const el = { '@type': 'ListItem', position: i + 1, name: it.name };
          if (it.description) el.item = { '@type': 'Thing', name: it.name, description: it.description, ...(it.url ? { url: it.url } : {}) };
          else if (it.url) el.url = it.url;
          return el;
        }),
      }
    : null;

  const relatedLinks = (post.related || [])
    .map((r) => `<link rel="related" href="${abs(typeof r === 'string' ? r : r.href)}"/>`)
    .join('\n');
  const toc = post.toc.map((t) => `<a href="${t.href}">${t.label}</a>`).join('');
  const L = T || {
    keyTakeaways: 'TL;DR', whoIroIsFor: 'Who Iro is for', fitFor: 'For', fitFixes: 'What it fixes', fitNotFit: 'Not a fit if',
    disclosure: '<strong>Editorial note:</strong> Iro AI is our app. Where it appears below we say so, and it has to earn its spot by the same criteria as everything else.',
    inThisPost: 'In this post', readNext: 'Read next', faq: 'FAQ', aboutAuthor: 'About the author',
  };
  const tx = (h) => (lang ? localizeHrefs(h, lang) : h);

  // TL;DR box ("Key takeaways" before Nov 2026) — the highest-leverage GEO block. Sits at the very top of
  // the body so answer engines lift it almost verbatim into summaries.
  const takeaways = (post.keyTakeaways && post.keyTakeaways.length)
    ? `<aside class="key-takeaways" aria-label="${L.keyTakeaways}"><h2>${L.keyTakeaways}</h2><ul>${post.keyTakeaways
        .map((t) => `<li>${tx(t)}</li>`)
        .join('')}</ul></aside>`
    : '';

  // "Who Iro is for" box: who the app fits, what it fixes, and when it is the
  // wrong pick. Sits under the takeaways so a buyer (or an answer engine) can
  // judge fit before reading the comparison. Set `"fit": { forWho, fixes, notFit }`.
  const fit = post.fit
    ? `<aside class="key-takeaways fit" aria-label="${L.whoIroIsFor}"><h2>${L.whoIroIsFor}</h2><ul><li><strong>${L.fitFor}:</strong> ${tx(post.fit.forWho)}</li><li><strong>${L.fitFixes}:</strong> ${tx(post.fit.fixes)}</li><li><strong>${L.fitNotFit}:</strong> ${tx(post.fit.notFit)}</li></ul></aside>`
    : '';

  // Short note under the TL;DR, e.g. a pointer to a newer post. English page only,
  // since translations have no copy of it. Set `"notice": "<strong>..</strong> .. <a href>..</a>"`.
  const notice = post.notice && !lang ? `<p class="disclosure">${post.notice}</p>` : '';

  // Editorial disclosure for posts that rank Iro against competitors. This used
  // to be hand-injected into the built HTML, which meant every rebuild silently
  // dropped it — set `"disclosure": true` on the post instead.
  const disclosure = post.disclosure
    ? `<p class="disclosure">${L.disclosure}</p>`
    : '';

  // Content body: sections, with an inline CTA after the Nth section + a closing CTA.
  const after = (post.inlineCtaAfter || 2) - 1;
  const lines = [takeaways, notice, fit, disclosure, `<div class="toc"><strong>${L.inThisPost}</strong>${toc}</div>`].filter(Boolean);
  const ctaBase = T ? { ...cfg.cta, ...T.cta } : cfg.cta;
  post.sections.forEach((s, i) => {
    lines.push(`<h2 id="${s.id}">${s.heading}</h2>`);
    lines.push(tx(s.html));
    if (i === after) lines.push(ctaBox(post.slug, post.cta, ctaBase));
  });
  lines.push('');
  lines.push(ctaBox(post.slug, post.cta, ctaBase));
  const content = lines.join('\n');

  // On a translation, a Read next link with no same-language version says it is in English.
  const readNext = post.readNext
    .map((r) => {
      if (!lang) return `<li><a href="${r.href}">${r.label}</a></li>`;
      const href = tx(`href="${r.href}"`).slice(6, -1);
      const en = href === r.href && r.href !== '/' ? ` <span lang="${T.htmlLang}">${T.inEnglish}</span>` : '';
      return `<li><a href="${href}"${en ? ' hreflang="en"' : ''}>${r.label}</a>${en}</li>`;
    })
    .join('');
  // Surface curated non-blog `related` targets (path/topic/money pages) as visible
  // links — until now they rendered only as invisible <link rel="related"> head
  // tags, so the cross-cluster equity never reached crawlers or readers.
  const readNextHrefs = new Set(post.readNext.map((r) => r.href));
  const exploreLinks = (post.related || [])
    .map((r) => (typeof r === 'string' ? { href: r } : r))
    .filter((r) => !r.href.startsWith('/blog/') && !readNextHrefs.has(r.href) && r.href !== '/quiz')
    .filter((r) => fs.existsSync(path.join(ROOT, r.href.replace(/^\//, '') + '.html')))
    .slice(0, 4)
    .map((r) => {
      // Pinned short labels (site.config.json exploreLabels) win over the
      // target page's <title>, so retitling a page for SERP keywords does not
      // silently relabel every post that links to it on the next regenerate.
      let label = r.label || (cfg.exploreLabels || {})[r.href];
      if (!label) {
        const f = path.join(ROOT, r.href.replace(/^\//, '') + '.html');
        const m = fs.readFileSync(f, 'utf8').match(/<title[^>]*>(.*?)<\/title>/s);
        label = m ? m[1].split('|')[0].split(/[:\u2014]/)[0].trim() : '';
      }
      if (!label) label = r.href.replace(/^\//, '').replace(/-/g, ' ');
      return `<li><a href="${r.href}">${esc(label)}</a></li>`;
    })
    .join('');
  // Explore labels come from the English pages' titles, so translations skip the block.
  const exploreBlock = exploreLinks && !lang
    ? `\n<section class="related"><h2>Explore on Iro</h2><ul>${exploreLinks}</ul></section>`
    : '';
  const faq = post.faq.map((f) => `<details><summary>${f.q}</summary><p>${tx(f.a)}</p></details>`).join('');

  // "More in <hub>": siblings from the same hub, picked as the posts on either
  // side of this one in hub order (wrapping round). Every post therefore gets a
  // visible link from its six nearest siblings, so none is left orphaned, and
  // the hub page itself is linked at the end.
  let hubBlock = '';
  if (pillar && pillar.posts.length > 1) {
    const sib = pillar.posts;
    const i = sib.findIndex((x) => x.slug === post.slug);
    const seen = new Set([post.slug]);
    const picks = [];
    for (let k = 1; picks.length < 6 && k < sib.length; k++) {
      for (const j of [i + k, i - k]) {
        const x = sib[((j % sib.length) + sib.length) % sib.length];
        if (picks.length < 6 && !seen.has(x.slug)) {
          seen.add(x.slug);
          picks.push(x);
        }
      }
    }
    const items = picks.map((x) => `<li><a href="/blog/${x.slug}">${x.title}</a><p>${esc(x.lede || x.description)}</p></li>`).join('');
    const name = esc(pillar.shortName || pillar.title);
    hubBlock = `\n<section class="related hub-related" aria-labelledby="more-in-hub"><h2 id="more-in-hub">More in ${name}</h2><ul>${items}</ul><p class="hub-more"><a href="/blog/${pillar.slug}">See all ${sib.length} ${name} posts and the full guide</a></p></section>`;
  }

  const pillarMeta = pillar ? `<span><a href="/blog/${pillar.slug}">${esc(pillar.shortName || pillar.title)}</a></span>` : '';

  return `<!doctype html>
<html lang="${T ? T.htmlLang : 'en'}">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<meta name="apple-itunes-app" content="app-id=6759628066"/>
<title>${esc(metaTitle)} | Iro AI</title>
<meta name="description" content="${esc(desc)}"/>
<meta name="keywords" content="${esc(kw)}"/>
<meta name="application-name" content="Iro AI"/>
<meta name="apple-mobile-web-app-title" content="Iro AI"/>
<meta name="apple-mobile-web-app-capable" content="yes"/>
<meta name="msapplication-TileColor" content="#0B0920"/>
<meta name="msapplication-TileImage" content="${cfg.icons.tile}"/>
<meta name="author" content="${esc(au.name)}"/>
<meta name="publisher" content="Iro AI"/>
<meta name="copyright" content="${cfg.copyright}"/>
<meta name="rating" content="general"/>
<meta name="referrer" content="strict-origin-when-cross-origin"/>
<meta name="DC.title" content="${esc(metaTitle)} | Iro AI"/>
<meta name="DC.creator" content="${esc(au.name)}"/>
<meta name="DC.publisher" content="Iro AI"/>
<meta name="DC.language" content="${T ? T.inLanguage : 'en-US'}"/>
<meta name="DC.rights" content="${cfg.copyright}"/>
<meta name="DC.source" content="${D}"/>
<meta name="DC.date" content="${dp}"/>
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"/>
<meta name="theme-color" content="#0B0920"/>
<link rel="canonical" href="${url}"/>
${(versions.length ? versions : [{ hreflang: 'en', url }]).map((v) => `<link rel="alternate" hreflang="${v.hreflang}" href="${v.url}"/>`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${enUrl}"/>
<link rel="alternate" type="text/plain" title="LLM-readable product summary" href="/llms.txt"/>
<link rel="alternate" type="text/plain" title="Detailed LLM-readable product reference" href="/llms-full.txt"/>
<link rel="alternate" type="text/plain" title="AI assistant and crawler policy" href="/ai.txt"/>
<link rel="alternate" type="text/plain" title="LLM resource index" href="/llms-index.txt"/>
<link rel="alternate" type="application/rss+xml" title="Iro AI changelog (RSS)" href="/rss.xml"/>
<link rel="dns-prefetch" href="//apps.apple.com"/>
<link rel="alternate" type="application/atom+xml" title="Iro AI changelog (Atom)" href="/atom.xml"/>
<link rel="alternate" type="application/feed+json" title="Iro AI changelog (JSON Feed)" href="/feed.json"/>
${T ? '' : `<link rel="alternate" type="text/markdown" title="Post in Markdown" href="${D}/llms/blog/${post.slug}.md"/>\n`}<link rel="manifest" href="/manifest.json"/>
<link rel="alternate" type="application/ld+json" title="Iro AI machine-readable product feed" href="/iro.json"/>
<meta property="article:published_time" content="${iso(dp)}"/>
<meta property="article:modified_time" content="${iso(dm)}"/>
<meta property="article:author" content="${esc(au.name)}"/>
<meta property="article:section" content="${esc(section)}"/>
<meta property="og:title" content="${esc(metaTitle)}"/>
<meta property="og:description" content="${esc(desc)}"/>
<meta property="og:image" content="${ogImg}"/>
<meta property="og:image:width" content="1200"/>
<meta property="og:image:height" content="630"/>
<meta property="og:url" content="${url}"/>
<meta property="og:type" content="article"/>
<meta property="og:site_name" content="Iro AI"/>
<meta property="og:locale" content="${T ? T.ogLocale : 'en_US'}"/>${versions.filter((v) => v.lang !== lang).map((v) => `\n<meta property="og:locale:alternate" content="${v.lang ? UI[v.lang].ogLocale : 'en_US'}"/>`).join('')}
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:site" content="${cfg.twitterSite}"/>
<meta name="twitter:title" content="${esc(metaTitle)}"/>
<meta name="twitter:description" content="${esc(desc)}"/>
<meta name="twitter:image" content="${ogImg}"/>${socialCoverMeta(post)}${post.hero ? `\n<meta property="og:image:alt" content="${esc(post.hero.alt)}"/>\n${heroPreload(post.hero)}` : ''}
${HEAD_ICONS}
<script type="application/ld+json">${jsonld(blogPosting)}</script>
<script type="application/ld+json">${jsonld(breadcrumb)}</script>
<style>${STYLE}</style>
${FONTS_CSS}
${relatedLinks}
<script type="application/ld+json">${jsonld(faqLd)}</script>${
    // Concatenate: a comma here would keep only the last block and silently drop HowTo.
    (howToLd ? `\n<script type="application/ld+json">${jsonld(howToLd)}</script>` : '') +
    (itemListLd ? `\n<script type="application/ld+json">${jsonld(itemListLd)}</script>` : '')
  }
${ANALYTICS}
</head>
<body><div class="page">
${T ? navHtml(T) : NAV}
<main>
<article class="hero">
<p class="eyebrow">${T ? T.eyebrow : cfg.blog.heroEyebrow}</p>
<h1>${title}</h1>
<p class="lede">${post.lede}</p>
<p class="meta"><span>${T ? T.by : 'By'} <a href="${au.url}" rel="author" target="_blank">${esc(au.name)}</a></span>${T ? `<span><time datetime="${dp}">${T.published} ${locDate(dp, T)}</time></span>${dm !== dp ? `<span><time datetime="${dm}">${T.updated} ${locDate(dm, T)}</time></span>` : ''}` : `${dm !== dp ? `<span>Published <time datetime="${dp}">${enDate(dp)}</time></span>` : ''}<span>Last updated <time datetime="${dm}">${enDate(dm)}</time></span>`}<span>${T ? T.minRead.replace('{n}', rt) : `~${rt} min read`}</span>${pillarMeta}</p>${post.updatedNote ? `\n<p class="meta"><span>${esc(post.updatedNote)}</span></p>` : ''}${T ? `\n<p class="meta"><span>${T.translatedNote.replace('{href}', enUrl.replace(D, '')).replace('{date}', locDate(postBySlug[post.slug].dateModified || postBySlug[post.slug].datePublished, T))}</span></p>` : ''}${langSwitch(post.slug, lang)}
${post.hero ? heroPicture(post.hero) : `<img class="hero-img" src="${heroSrc}" alt="${esc(title)}" width="1200" height="630"/>`}
</article>
<div class="content">
${content}
</div>
${T ? bottomBanner({ variant: bannerVariant(post.slug), slug: post.slug, image: localScreen('learning-path', lang), text: T.banner }) : bottomBanner({ variant: bannerVariant(post.slug), slug: post.slug })}
<section class="related"><h2>${L.readNext}</h2><ul>${readNext}</ul></section>${T ? '' : hubBlock}${exploreBlock}
<section class="faq"><h2>${L.faq}</h2>${faq}</section>${post.askAi ? '\n' + askAiBlock(post.askAiPrompt, 'blog:' + (lang ? lang + '/' : '') + post.slug, T) : ''}
<section class="related"><h2>${L.aboutAuthor}</h2><ul><li><a href="${au.url}" rel="author" target="_blank">${esc(au.name)}</a><p>${esc(au.bio)}</p></li></ul></section>
</main>
${T ? footerHtml(T) : FOOTER}
</div></body></html>
`;
}

// ---------- pillar hub renderer ----------
function renderPillar(pillar) {
  const url = pillarUrl(pillar);
  const ogImg = pillar.ogImage || og(pillar.slug); // absolute
  const heroSrc = pillar.heroImage || `/assets/og/${pillar.slug}.png`; // relative
  const dp = pillar.datePublished || cfg.buildDate;
  const dm = pillar.dateModified || dp;
  const kw = (pillar.keywords || []).join(', ');
  const clusterPosts = pillar.posts;

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: pillar.title,
    itemListElement: clusterPosts.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: postUrl(p),
      name: p.title,
    })),
  };
  const collection = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': url + '#page',
    name: pillar.title,
    headline: pillar.title,
    description: pillar.description,
    url,
    image: ogImg,
    datePublished: dp,
    dateModified: dm,
    inLanguage: 'en-US',
    isPartOf: { '@type': 'Blog', '@id': D + '/blog#blog', name: 'Iro AI Blog', url: D + '/blog' },
    about: (pillar.keywords || []).map((k) => ({ '@type': 'Thing', name: k })),
    publisher: { '@type': 'Organization', '@id': D + '/#organization', name: 'Iro AI', url: D },
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', 'h2'] },
  };
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Iro AI', item: D + '/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: D + '/blog' },
      { '@type': 'ListItem', position: 3, name: pillar.title, item: url },
    ],
  };
  const faqLd = pillar.faq
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: pillar.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: stripTags(f.a) },
        })),
      }
    : null;

  const relatedLinks = (pillar.related || []).map((r) => `<link rel="related" href="${abs(r)}"/>`).join('\n');

  const postsList = clusterPosts
    .map(
      (p) =>
        `<li><h2><a href="/blog/${p.slug}">${p.title}</a></h2><p class="meta"><span>${p.datePublished}</span><span>~${p.readingTime} min read</span></p><p>${esc(
          p.description
        )}</p></li>`
    )
    .join('');

  const otherPillars = pillars.filter((x) => x.slug !== pillar.slug);
  const related = [
    ...otherPillars.map((x) => `<li><a href="/blog/${x.slug}">${x.title}</a><p>${esc(x.tagline)}</p></li>`),
    ...(pillar.relatedLabels || []).map((r) => `<li><a href="${r.href}">${r.label}</a></li>`),
  ].join('');

  // The hub guide: a standalone read (~1,500 words) shown above the post list.
  const guide = pillar.guide || [];
  const guideHtml = guide.map((g) => `<h2 id="${g.id}">${g.heading}</h2>\n${g.html}`).join('\n');
  const guideToc = guide.length
    ? `<div class="toc"><strong>In this guide</strong>${guide
        .map((g) => `<a href="#${g.id}">${g.heading}</a>`)
        .join('')}<a href="#all-posts">All ${clusterPosts.length} posts</a>${pillar.faq ? '<a href="#faq">FAQ</a>' : ''}</div>`
    : '';

  const faqSection = pillar.faq
    ? `<section class="faq" id="faq"><h2>FAQ</h2>${pillar.faq
        .map((f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`)
        .join('')}</section>`
    : '';

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<meta name="apple-itunes-app" content="app-id=6759628066"/>
<title>${esc(pillar.title)} | Iro AI</title>
<meta name="description" content="${esc(pillar.description)}"/>
<meta name="keywords" content="${esc(kw)}"/>
<meta name="application-name" content="Iro AI"/>
<meta name="apple-mobile-web-app-title" content="Iro AI"/>
<meta name="apple-mobile-web-app-capable" content="yes"/>
<meta name="msapplication-TileColor" content="#0B0920"/>
<meta name="msapplication-TileImage" content="${cfg.icons.tile}"/>
<meta name="author" content="Iro AI"/>
<meta name="publisher" content="Iro AI"/>
<meta name="copyright" content="${cfg.copyright}"/>
<meta name="referrer" content="strict-origin-when-cross-origin"/>
<meta name="DC.title" content="${esc(pillar.title)} | Iro AI"/>
<meta name="DC.creator" content="Iro AI"/>
<meta name="DC.publisher" content="Iro AI"/>
<meta name="DC.language" content="en-US"/>
<meta name="DC.rights" content="${cfg.copyright}"/>
<meta name="DC.source" content="${D}"/>
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"/>
<meta name="theme-color" content="#0B0920"/>
<link rel="canonical" href="${url}"/>
<link rel="alternate" hreflang="en" href="${url}"/>
<link rel="alternate" hreflang="x-default" href="${url}"/>
<link rel="alternate" type="text/plain" title="LLM-readable product summary" href="/llms.txt"/>
<link rel="alternate" type="text/plain" title="Detailed LLM-readable product reference" href="/llms-full.txt"/>
<link rel="alternate" type="text/plain" title="AI assistant and crawler policy" href="/ai.txt"/>
<link rel="alternate" type="text/plain" title="LLM resource index" href="/llms-index.txt"/>
<link rel="alternate" type="application/rss+xml" title="Iro AI blog feed" href="/blog/rss.xml"/>
<link rel="alternate" type="application/atom+xml" title="Iro AI blog feed (Atom)" href="/blog/atom.xml"/>
<link rel="alternate" type="application/feed+json" title="Iro AI blog (JSON Feed)" href="/blog/feed.json"/>
<link rel="dns-prefetch" href="//apps.apple.com"/>
<link rel="alternate" type="text/markdown" title="Pillar in Markdown" href="${D}/llms/blog/${pillar.slug}.md"/>
<link rel="manifest" href="/manifest.json"/>
<link rel="alternate" type="application/ld+json" title="Iro AI machine-readable product feed" href="/iro.json"/>
<meta property="og:title" content="${esc(pillar.title)}"/>
<meta property="og:description" content="${esc(pillar.description)}"/>
<meta property="og:image" content="${ogImg}"/>
<meta property="og:image:width" content="1200"/>
<meta property="og:image:height" content="630"/>
<meta property="og:url" content="${url}"/>
<meta property="og:type" content="website"/>
<meta property="og:site_name" content="Iro AI"/>
<meta property="og:locale" content="en_US"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:site" content="${cfg.twitterSite}"/>
<meta name="twitter:title" content="${esc(pillar.title)}"/>
<meta name="twitter:description" content="${esc(pillar.description)}"/>
<meta name="twitter:image" content="${ogImg}"/>${socialCoverMeta(pillar)}${pillar.hero ? `
<meta property="og:image:alt" content="${esc(pillar.hero.alt)}"/>
${heroPreload(pillar.hero)}` : ''}
${HEAD_ICONS}
<script type="application/ld+json">${jsonld(collection)}</script>
<script type="application/ld+json">${jsonld(breadcrumb)}</script>
<script type="application/ld+json">${jsonld(itemList)}</script>${
    faqLd ? `\n<script type="application/ld+json">${jsonld(faqLd)}</script>` : ''
  }
<style>${STYLE}</style>
${FONTS_CSS}
${relatedLinks}
${ANALYTICS}
</head>
<body><div class="page">
${NAV}
<main>
<article class="hero">
<p class="eyebrow">Pillar · Iro AI Blog</p>
<h1>${pillar.title}</h1>
<p class="lede">${pillar.lede || pillar.description}</p>
<p class="meta"><span>By Iro AI</span><span>Updated ${dm}</span><span>${clusterPosts.length} posts</span></p>
${pillar.hero ? heroPicture(pillar.hero) : `<img class="hero-img" src="${heroSrc}" alt="${esc(pillar.title)}" width="1200" height="630"/>`}
</article>
<div class="content">
${(pillar.intro || []).map((h) => h).join('\n')}
${guideToc}
${guideHtml}
${ctaBox(pillar.slug)}
</div>
${bottomBanner({ variant: bannerVariant(pillar.slug), slug: pillar.slug })}
<section class="related" id="all-posts"><h2>All ${clusterPosts.length} ${esc(pillar.shortName || pillar.title)} posts</h2><ul class="posts-list">${postsList}</ul></section>
${faqSection}
<section class="related"><h2>Explore more</h2><ul>${related}</ul></section>
</main>
${FOOTER}
</div></body></html>
`;
}

// ---------- blog index ----------
function renderIndex() {
  const b = cfg.blog;
  const blogPostLd = posts.map((p) => ({
    '@type': 'BlogPosting',
    headline: p.title,
    description: p.description,
    url: postUrl(p),
    datePublished: p.datePublished,
    image: p.ogImage || og(p.slug),
  }));
  const blogLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': D + '/blog#blog',
    name: 'Iro AI Blog',
    url: D + '/blog',
    image: D + b.ogImage,
    description: b.description,
    inLanguage: 'en-US',
    publisher: { '@type': 'Organization', '@id': D + '/#organization', name: 'Iro AI', url: D },
    blogPost: blogPostLd,
  };
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Iro AI', item: D + '/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: D + '/blog' },
    ],
  };
  const webpage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'The Iro AI blog',
    url: D + '/blog',
    image: D + b.ogImage,
    description: b.description,
    isPartOf: { '@id': D + '/#website' },
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', 'h2'] },
    datePublished: cfg.firstDate,
    dateModified: cfg.buildDate,
    inLanguage: 'en-US',
  };
  const pillarsLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Iro AI blog pillars',
    itemListElement: pillars.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: pillarUrl(p),
      name: p.title,
    })),
  };

  // ---- hub blocks (design: flat indigo cards, mint accent; every post link stays in the DOM) ----
  const ICONS = {
    map: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    unlock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/>',
    star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/>',
    book: '<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-4.6A8 8 0 1 1 21 12z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  };
  const icon = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k] || ICONS.book}</svg>`;
  const SECTION_ART = { 'AI fluency': ['section-ai-fluency', 'section-ai-fluency-2', 'section-ai-fluency-3'], 'AI tools': ['section-ai-tools', 'section-ai-tools-2', 'section-ai-tools-3'], 'AI agents': ['section-ai-agents'], 'Prompt engineering': ['section-prompt-engineering'], 'AI fundamentals': ['section-ai-fundamentals'] };
  const artCounter = {};
  const artFor = (p) => {
    const list = SECTION_ART[p.articleSection] || ['blog-hub'];
    const n = artCounter[p.articleSection] = (artCounter[p.articleSection] || 0) + 1;
    return list[(n - 1) % list.length];
  };
  const thumb = (p) => {
    // Preserve the existing index rotation for other articles. A generic card
    // has historically consumed two slots (its WebP and its JPEG fallback).
    if (p.hero?.replacesSectionArt) artCounter[p.articleSection] = (artCounter[p.articleSection] || 0) + 2;
    if (p.hero) return `<picture><source type="image/webp" srcset="/assets/hero/${p.hero.slug}-640.webp"/><img src="${p.hero.fallback}" alt="" width="640" height="${Math.round(640 * p.hero.height / p.hero.width)}" loading="lazy" decoding="async"/></picture>`;
    return `<picture><source type="image/webp" srcset="/assets/hero/${artFor(p)}-640.webp"/><img src="/assets/hero/${artFor(p)}-1000.jpg" alt="" width="640" height="360" loading="lazy" decoding="async"/></picture>`;
  };
  const fmtDate = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  const sectionKey = (name) => String(name || 'Other').toLowerCase().replace(/[^a-z0-9]+/g, '-');

  const sorted = [...posts].sort((a, b) => String(b.datePublished || '').localeCompare(String(a.datePublished || '')) || (a.order || 0) - (b.order || 0));
  // Filter chips and card pills follow the topic hubs, so the index, the hubs
  // and the "More in" block under each post all use the same grouping.
  const hubName = (p) => (pillarBySlug[p.pillar] ? pillarBySlug[p.pillar].shortName || pillarBySlug[p.pillar].title : p.articleSection || 'Other');
  const counts = {};
  for (const p of sorted) counts[hubName(p)] = (counts[hubName(p)] || 0) + 1;
  const sections = Object.entries(counts).sort((x, y) => y[1] - x[1]);
  const lastUpdated = sorted.reduce((m, p) => ((p.dateModified || p.datePublished) > m ? p.dateModified || p.datePublished : m), '');

  const heroArt = b.hero
    ? `<figure class="hub-hero-art"><picture><source type="image/webp" srcset="${heroSrcset(b.hero)}" sizes="(max-width: 900px) calc(100vw - 40px), 560px"/><img src="${b.ogImage}" alt="${esc(b.hero.alt)}" width="1200" height="630" fetchpriority="high" decoding="async"/></picture></figure>`
    : '';
  const heroPreload = b.hero
    ? `<link rel="preload" as="image" type="image/webp" imagesrcset="${heroSrcset(b.hero)}" imagesizes="(max-width: 900px) calc(100vw - 40px), 560px" fetchpriority="high"/>`
    : '';
  const pillarCards = pillars
    .map((p) => `<a class="hub-pillar" href="/blog/${p.slug}"><b>${p.title}</b><span>${esc(p.tagline)}</span><i>${p.posts.length} posts</i></a>`)
    .join('');
  const exploreCards = (b.explore || [])
    .map((x) => `<a class="hub-explore-card" href="${x.href}"><b>${esc(x.title)}</b><span>${esc(x.sub)}</span>${icon(x.icon)}</a>`)
    .join('');
  const chips = [`<button class="chip on" type="button" data-f="all" aria-pressed="true">All <span>${sorted.length}</span></button>`]
    .concat(sections.map(([name, n]) => `<button class="chip" type="button" data-f="${sectionKey(name)}" aria-pressed="false">${esc(name)} <span>${n}</span></button>`))
    .join('');
  const cards = sorted
    .map(
      (p) => `<article class="hub-card" data-s="${sectionKey(hubName(p))}">
<a class="hub-card-media" href="/blog/${p.slug}" tabindex="-1" aria-hidden="true">${thumb(p)}</a>
<div class="hub-card-body">
<p class="hub-card-meta"><span class="hub-pill">${esc(hubName(p))}</span><span>${p.readingTime} min read</span></p>
<h3><a href="/blog/${p.slug}">${p.title}</a></h3>
<time datetime="${p.datePublished}">${fmtDate(p.datePublished)}</time>
<p class="hub-card-x">${esc(p.description)}</p>
<a class="hub-card-more" href="/blog/${p.slug}">Read the post →</a>
</div>
</article>`
    )
    .join('\n');
  const INITIAL = 24;
  const hubScript = `<script>(function(){var g=document.getElementById('hubGrid'),more=document.getElementById('hubMore'),chips=document.querySelectorAll('.hub-filter .chip');if(!g)return;function expand(){g.removeAttribute('data-collapsed');if(more&&more.parentNode)more.parentNode.removeChild(more);}
if(more)more.addEventListener('click',expand);
chips.forEach(function(c){c.addEventListener('click',function(){var f=c.getAttribute('data-f');chips.forEach(function(o){var on=o===c;o.classList.toggle('on',on);o.setAttribute('aria-pressed',on?'true':'false');});expand();var n=0;g.querySelectorAll('.hub-card').forEach(function(card){var show=f==='all'||card.getAttribute('data-s')===f;card.hidden=!show;if(show)n++;});var live=document.getElementById('hubCount');if(live)live.textContent=n+(n===1?' post':' posts');});});})();</script>`;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<meta name="apple-itunes-app" content="app-id=6759628066"/>
<title>The Iro AI Blog — Practical AI Fluency</title>
<meta name="description" content="${esc(b.description)}"/>
<meta name="keywords" content="${esc(b.keywords)}"/>
<meta name="application-name" content="Iro AI"/>
<meta name="apple-mobile-web-app-title" content="Iro AI"/>
<meta name="apple-mobile-web-app-capable" content="yes"/>
<meta name="msapplication-TileColor" content="#0B0920"/>
<meta name="msapplication-TileImage" content="${cfg.icons.tile}"/>
<meta name="author" content="Iro AI"/>
<meta name="publisher" content="Iro AI"/>
<meta name="copyright" content="${cfg.copyright}"/>
<meta name="referrer" content="strict-origin-when-cross-origin"/>
<meta name="DC.title" content="The Iro AI Blog"/>
<meta name="DC.creator" content="Iro AI"/>
<meta name="DC.publisher" content="Iro AI"/>
<meta name="DC.language" content="en-US"/>
<meta name="DC.rights" content="${cfg.copyright}"/>
<meta name="DC.source" content="${D}"/>
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"/>
<meta name="theme-color" content="#0B0920"/>
<link rel="canonical" href="${D}/blog"/>
${heroPreload}
<link rel="alternate" hreflang="en" href="${D}/blog"/>
<link rel="alternate" hreflang="x-default" href="${D}/blog"/>
<link rel="alternate" type="text/plain" title="LLM-readable product summary" href="/llms.txt"/>
<link rel="alternate" type="text/plain" title="Detailed LLM-readable product reference" href="/llms-full.txt"/>
<link rel="alternate" type="text/plain" title="AI assistant and crawler policy" href="/ai.txt"/>
<link rel="alternate" type="text/plain" title="LLM resource index" href="/llms-index.txt"/>
<link rel="alternate" type="application/rss+xml" title="Iro AI blog feed" href="/blog/rss.xml"/>
<link rel="alternate" type="application/atom+xml" title="Iro AI blog feed (Atom)" href="/blog/atom.xml"/>
<link rel="alternate" type="application/feed+json" title="Iro AI blog (JSON Feed)" href="/blog/feed.json"/>
<link rel="dns-prefetch" href="//apps.apple.com"/>
<link rel="manifest" href="/manifest.json"/>
<link rel="alternate" type="application/ld+json" title="Iro AI machine-readable product feed" href="/iro.json"/>
<meta property="og:title" content="The Iro AI Blog"/>
<meta property="og:description" content="${esc(b.description)}"/>
<meta property="og:image" content="${D}${b.ogImage}"/>
<meta property="og:image:width" content="1200"/>
<meta property="og:image:height" content="630"/>
<meta property="og:url" content="${D}/blog"/>
<meta property="og:type" content="website"/>
<meta property="og:site_name" content="Iro AI"/>
<meta property="og:locale" content="en_US"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:site" content="${cfg.twitterSite}"/>
<meta name="twitter:title" content="The Iro AI Blog"/>
<meta name="twitter:description" content="${esc(b.description)}"/>
<meta name="twitter:image" content="${D}${b.ogImage}"/>${socialCoverMeta(b)}
<meta property="og:image:alt" content="${esc(b.hero.alt)}"/>
${HEAD_ICONS}
<script type="application/ld+json">${jsonld(blogLd)}</script>
<script type="application/ld+json">${jsonld(breadcrumb)}</script>
<script type="application/ld+json">${jsonld(webpage)}</script>
<script type="application/ld+json">${jsonld(pillarsLd)}</script>
<style>${STYLE}</style>
${FONTS_CSS}
${ANALYTICS}
</head>
<body><div class="page">
${NAV}
<main class="hub">
<section class="hub-hero">
<div class="hub-hero-copy">
<p class="eyebrow">${b.heroEyebrow}</p>
<h1>${b.heroTitle}</h1>
<p class="lede">${b.description}</p>
<ul class="hub-stats"><li><b>${sorted.length}</b> posts</li><li><b>${pillars.length}</b> pillars</li><li>Updated <b>${fmtDate(lastUpdated)}</b></li></ul>
</div>
${heroArt}
</section>
<section class="hub-editorial" aria-labelledby="hub-editorial-h">
<h2 id="hub-editorial-h">${esc(b.editorialHeading)}</h2>
<p>${esc(b.editorialBody)} <a href="${b.editorialLink.href}">${esc(b.editorialLink.label)} →</a></p>
</section>
<section class="hub-pillars" aria-labelledby="hub-pillars-h">
<h2 class="hub-h" id="hub-pillars-h">${b.pillarsHeading}</h2>
<p class="hub-sub">${esc(b.pillarsIntro)}</p>
<div class="hub-pillar-grid">${pillarCards}</div>
</section>
<section class="hub-explore" aria-labelledby="hub-explore-h">
<h2 class="hub-h" id="hub-explore-h">${esc(b.exploreHeading)}</h2>
<p class="hub-sub">${esc(b.exploreIntro)}</p>
<div class="hub-explore-grid">${exploreCards}</div>
</section>
<section class="hub-posts" aria-labelledby="hub-posts-h">
<h2 class="hub-h" id="hub-posts-h">${esc(b.postsHeading)}</h2>
<p class="hub-sub">${esc(b.postsIntro)} <span id="hubCount" aria-live="polite"></span></p>
<div class="hub-filter" role="group" aria-label="Filter posts by topic">${chips}</div>
<div class="hub-grid" id="hubGrid" data-collapsed>
${cards}
</div>
<p class="hub-more"><button id="hubMore" type="button">Show all ${sorted.length} posts</button></p>
<noscript><style>.hub-grid[data-collapsed] .hub-card{display:flex!important}.hub-more{display:none}</style></noscript>
</section>
</main>
${hubScript}
${FOOTER}
</div></body></html>
`;
}

// ---------- feeds ----------
function renderRss() {
  const last = posts.reduce((m, p) => (p.datePublished > m ? p.datePublished : m), posts[0].datePublished);
  const items = posts
    .map(
      (p) => `    <item>
      <title>${xml(p.title)}</title>
      <link>${postUrl(p)}</link>
      <guid isPermaLink="true">${postUrl(p)}</guid>
      <pubDate>${rfc822(p.datePublished)}</pubDate>
      <dc:creator>Iro AI</dc:creator>
      <category>${xml(p.feedCategory)}</category>
      <description>${xml(p.description)}</description>
    </item>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
     xmlns:atom="http://www.w3.org/2005/Atom"
     xmlns:dc="http://purl.org/dc/elements/1.1/"
     xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>Iro AI Blog</title>
    <link>${D}/blog</link>
    <description>${xml(cfg.blog.description)}</description>
    <language>en-US</language>
    <atom:link href="${D}/blog/rss.xml" rel="self" type="application/rss+xml"/>
    <lastBuildDate>${rfc822(last)}</lastBuildDate>
    <generator>tryiro.com</generator>
    <copyright>${cfg.copyright}</copyright>
    <image>
      <url>${D}${cfg.blog.ogImage}</url>
      <title>Iro AI Blog</title>
      <link>${D}/blog</link>
    </image>
${items}
  </channel>
</rss>
`;
}

function renderAtom() {
  const last = posts.reduce((m, p) => (p.dateModified || p.datePublished) > m ? p.dateModified || p.datePublished : m, posts[0].datePublished);
  const entries = posts
    .map(
      (p) => `  <entry>
    <title>${xml(p.title)}</title>
    <id>${postUrl(p)}</id>
    <link href="${postUrl(p)}"/>
    <updated>${iso(p.dateModified || p.datePublished)}</updated>
    <published>${iso(p.datePublished)}</published>
    <author><name>Iro AI</name></author>
    <category term="${xml(p.feedCategory)}"/>
    <summary>${xml(p.lede)}</summary>
  </entry>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en-US">
  <title>Iro AI Blog</title>
  <subtitle>${xml(cfg.blog.feedDescriptionShort)}</subtitle>
  <link rel="self" href="${D}/blog/atom.xml" type="application/atom+xml"/>
  <link rel="alternate" href="${D}/blog" type="text/html"/>
  <id>${D}/blog/atom.xml</id>
  <updated>${iso(last)}</updated>
  <rights>${cfg.copyright}</rights>
  <author><name>Iro AI</name><uri>${D}</uri></author>
  <icon>${D}${cfg.icons.favicon}</icon>
  <logo>${D}${cfg.icons.logo512}</logo>
${entries}
</feed>
`;
}

function renderJsonFeed() {
  const items = posts.map((p) => ({
    id: postUrl(p),
    url: postUrl(p),
    title: p.title,
    summary: p.lede,
    date_published: iso(p.datePublished),
    tags: p.feedTags,
  }));
  const feed = {
    version: 'https://jsonfeed.org/version/1.1',
    title: 'Iro AI Blog',
    home_page_url: D + '/blog',
    feed_url: D + '/blog/feed.json',
    description: cfg.blog.feedDescriptionShort,
    icon: D + cfg.icons.logo512,
    favicon: D + cfg.icons.favicon,
    language: 'en-US',
    authors: [{ name: 'Iro AI', url: D }],
    items,
  };
  return JSON.stringify(feed, null, 2) + '\n';
}

// ---------- sitemap ----------
function renderSitemap() {
  // `alts` (language versions of a translated post) adds xhtml:link alternates.
  const entry = (loc, lastmod, freq, prio, imgLoc, imgTitle, alts = []) => `  <url>
    <loc>${loc}</loc>${alts
      .map((v) => `\n    <xhtml:link rel="alternate" hreflang="${v.hreflang}" href="${v.url}"/>`)
      .join('')}${alts.length ? `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${alts[0].url}"/>` : ''}
    <lastmod>${lastmod}</lastmod>
    <changefreq>${freq}</changefreq>
    <priority>${prio}</priority>
    <image:image>
      <image:loc>${imgLoc}</image:loc>
      <image:title>${xml(imgTitle)}</image:title>
    </image:image>
  </url>`;
  // The index is as fresh as the newest post or hub it lists (the same date its
  // visible "Updated" stat shows), not cfg.buildDate, which lags by months.
  const indexDate = [...posts, ...pillars].reduce((m, p) => {
    const d = p.dateModified || p.datePublished || '';
    return d > m ? d : m;
  }, cfg.buildDate);
  const urls = [entry(D + '/blog', indexDate, 'weekly', '0.9', D + cfg.blog.ogImage, 'Iro AI Blog')];
  for (const p of pillars)
    urls.push(entry(pillarUrl(p), p.dateModified || cfg.buildDate, 'weekly', '0.88', p.ogImage || og(p.slug), p.title));
  for (const p of posts)
    urls.push(
      entry(postUrl(p), p.dateModified || p.datePublished, 'monthly', '0.85', p.ogImage || og(p.slug), p.title, versionsOf(p.slug))
    );
  for (const p of translatedPosts)
    urls.push(
      entry(locPostUrl(p, p.lang), p.dateModified || p.datePublished, 'monthly', '0.8', p.ogImage || og(p.slug), p.title, versionsOf(p.slug))
    );
  const xhtmlNs = translatedPosts.length ? '\n        xmlns:xhtml="http://www.w3.org/1999/xhtml"' : '';
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"${xhtmlNs}>
${urls.join('\n')}
</urlset>
`;
}

// ---------- Google News sitemap ----------
const NEWS_WINDOW_DAYS = 2;
function renderNewsSitemap() {
  // Deliberately the real clock, not cfg.buildDate: a news window is relative to
  // now by definition, and cfg.buildDate lags well behind the last deploy.
  const cutoff = new Date();
  cutoff.setUTCDate(cutoff.getUTCDate() - NEWS_WINDOW_DAYS);
  const recent = posts.filter((p) => new Date(iso(p.datePublished)) >= cutoff);
  const urls = recent
    .map(
      (p) => `  <url>
    <loc>${postUrl(p)}</loc>
    <news:news>
      <news:publication>
        <news:name>Iro AI</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${iso(p.datePublished)}</news:publication_date>
      <news:title>${xml(p.title)}</news:title>
      <news:keywords>${xml(p.keywords.join(', '))}</news:keywords>
    </news:news>
  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<!-- Generated by blog-engine/build.mjs. Google News only accepts articles from
     the last ${NEWS_WINDOW_DAYS} days, so this file is empty whenever nothing
     was published in that window. That is correct, not a bug. -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>
`;
}

// ---------- LLM markdown mirrors ----------
function renderPostMd(post) {
  const url = postUrl(post);
  const kwArr = '[' + post.keywords.map((k) => JSON.stringify(k)).join(', ') + ']';
  const sections = post.sections.map((s) => `## ${s.heading}\n\n${blocksToMd(s.html)}`).join('\n\n');
  const faq = post.faq.map((f) => `**${f.q}**\n\n${stripTags(f.a)}`).join('\n\n');
  const readNext = post.readNext.map((r) => `- [${r.label}](${abs(r.href)})`).join('\n');
  const takeawaysMd = (post.keyTakeaways && post.keyTakeaways.length)
    ? `## TL;DR\n\n${post.keyTakeaways.map((t) => `- ${stripTags(t)}`).join('\n')}\n\n`
    : '';
  const noticeMd = post.notice ? `${blocksToMd(`<p>${post.notice}</p>`)}\n\n` : '';
  const fitMd = post.fit
    ? `## Who Iro is for\n\n- **For:** ${stripTags(post.fit.forWho)}\n- **What it fixes:** ${stripTags(post.fit.fixes)}\n- **Not a fit if:** ${stripTags(post.fit.notFit)}\n\n`
    : '';
  return `---
title: "${post.title}"
canonical_url: "${url}"
site: "Iro AI"
site_url: "${D}"
app_store: "${cfg.appStoreUrl}"
language: en-US
keywords: ${kwArr}
date_published: "${post.datePublished}"
date_modified: "${post.dateModified || post.datePublished}"
reading_time_minutes: ${post.readingTime}
author: "${cfg.blogAuthor.name}"
license: "${cfg.copyright}"
canonical_llm_reference: "${D}/llms-full.txt"
pillar: "${post.pillar || ''}"
---

# ${post.title}

> ${post.lede}

**Canonical:** ${url}
**Published:** ${post.datePublished}${post.dateModified && post.dateModified !== post.datePublished ? `
**Updated:** ${post.dateModified}` : ''}
**Reading time:** ~${post.readingTime} min
**Author:** ${cfg.blogAuthor.name} — ${cfg.blogAuthor.jobTitle}

${takeawaysMd}${noticeMd}${fitMd}${sections}

## FAQ

${faq}

## Read next

${readNext}

## About the author

${cfg.blogAuthor.name} — ${cfg.blogAuthor.jobTitle}. ${post.authorBio || cfg.blogAuthor.bio}
`;
}

function renderPillarMd(pillar) {
  const url = pillarUrl(pillar);
  const kwArr = '[' + (pillar.keywords || []).map((k) => JSON.stringify(k)).join(', ') + ']';
  const intro = (pillar.intro || []).map((h) => blocksToMd(h)).join('\n\n');
  const list = pillar.posts.map((p) => `- [${p.title}](${postUrl(p)}) — ${p.description}`).join('\n');
  const guide = (pillar.guide || []).map((g) => `## ${g.heading}\n\n${blocksToMd(g.html)}`).join('\n\n');
  const faq = (pillar.faq || []).map((f) => `### ${f.q}\n\n${/<p[\s>]/.test(f.a) ? blocksToMd(f.a) : inlineMd(f.a)}`).join('\n\n');
  return `---
title: "${pillar.title}"
canonical_url: "${url}"
site: "Iro AI"
site_url: "${D}"
language: en-US
last_updated: "${pillar.dateModified || cfg.buildDate}"
keywords: ${kwArr}
author: "Iro AI"
license: "${cfg.copyright}"
type: "content-pillar"
---

# ${pillar.title}

> ${pillar.lede || pillar.description}

**Canonical:** ${url}
**Last updated:** ${pillar.dateModified || cfg.buildDate}

${intro}
${guide ? `\n${guide}\n` : ''}
## Posts in this pillar

${list}
${faq ? `\n## FAQ\n\n${faq}\n` : ''}`;
}

function renderIndexMd() {
  const list = posts.map((p) => `- [${p.title}](${postUrl(p)}) — ${p.description}`).join('\n');
  const pillarList = pillars.map((p) => `- [${p.title}](${pillarUrl(p)}) — ${p.tagline}`).join('\n');
  return `---
title: "The Iro AI blog"
canonical_url: "${D}/blog"
site: "Iro AI"
site_url: "${D}"
language: en-US
last_updated: "${cfg.buildDate}"
author: "Iro AI"
license: "${cfg.copyright}"
---

# The Iro AI blog

> ${cfg.blog.feedDescriptionShort}

**Canonical:** ${D}/blog
**Last updated:** ${cfg.buildDate}

## Pillars

${pillarList}

## Posts

${list}
`;
}

// ---------- write everything ----------
function write(rel, data) {
  const full = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, data);
  console.log('  wrote', rel);
}

console.log(`Iro AI blog engine — ${pillars.length} pillars, ${posts.length} posts`);
for (const post of posts) {
  if (!post.pillar || !pillarBySlug[post.pillar]) console.warn(`  ! post "${post.slug}" has unknown pillar "${post.pillar}"`);
  write(`blog/${post.slug}.html`, renderPost(post));
  write(`llms/blog/${post.slug}.md`, renderPostMd(post));
}
for (const t of translatedPosts) write(`${t.lang}/blog/${t.slug}.html`, renderPost(t));
for (const pillar of pillars) {
  write(`blog/${pillar.slug}.html`, renderPillar(pillar));
  write(`llms/blog/${pillar.slug}.md`, renderPillarMd(pillar));
}
write('blog/index.html', renderIndex());
write('llms/blog/index.md', renderIndexMd());
write('blog/rss.xml', renderRss());
write('blog/atom.xml', renderAtom());
write('blog/feed.json', renderJsonFeed());
write('blog-sitemap.xml', renderSitemap());

// Google News sitemaps must only list articles from the last two days; anything
// older is expected to be removed. Ours was hand-maintained and every entry had
// expired weeks ago, so it was pure noise. Generated from post dates now, which
// means it is either accurate or empty, never stale.
write('news-sitemap.xml', renderNewsSitemap());

// Keep clean-URL routing in sync: the site serves /blog/<slug> via explicit
// vercel.json rewrites (no cleanUrls). Warn about any slug missing a rewrite and
// write the full recommended block to dist/ for easy copy-paste.
try {
  const vercel = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  const sources = new Set((vercel.rewrites || []).map((r) => r.source));
  const slugs = [...pillars, ...posts].map((x) => x.slug);
  const routes = [
    ...slugs.map((s) => `/blog/${s}`),
    ...translatedPosts.map((t) => `/${t.lang}/blog/${t.slug}`),
  ];
  const missing = routes.filter((r) => !sources.has(r));
  const rewrites = [
    { source: '/blog', destination: '/blog/index.html' },
    ...routes.map((r) => ({ source: r, destination: `${r}.html` })),
  ];
  write('blog-engine/dist/vercel-blog-rewrites.json', JSON.stringify({ rewrites }, null, 2) + '\n');

  // Merge missing rewrites straight into vercel.json rather than only warning.
  // Canonical URLs and the sitemap both use the extensionless /blog/<slug>
  // form, so a post without a rewrite 404s at its own canonical URL while only
  // the .html works. That has silently orphaned posts twice; a warning is not
  // enough because the warning scrolls past. Insert after the last existing
  // /blog/ rewrite so relative order is preserved, and re-serialise with the
  // same 2-space formatting the file already uses (verified byte-identical on
  // round-trip), which keeps the diff to just the added entries.
  if (missing.length) {
    const list = vercel.rewrites || (vercel.rewrites = []);
    let at = -1;
    for (let i = 0; i < list.length; i++) if (/^\/([a-z-]+\/)?blog\//.test(String(list[i].source))) at = i;
    const added = missing.map((r) => ({ source: r, destination: `${r}.html` }));
    list.splice(at + 1, 0, ...added);
    fs.writeFileSync(path.join(ROOT, 'vercel.json'), JSON.stringify(vercel, null, 2) + '\n');
    console.log('\n  + vercel.json: added rewrites for', missing.join(', '));
  }
  // Translated posts are served with their Content-Language, like the localized homepages.
  const headers = vercel.headers || (vercel.headers = []);
  const haveHeaders = new Set(headers.map((h) => h.source));
  const langs = [...new Set(translatedPosts.map((t) => t.lang))].sort();
  const newHeaders = langs
    .filter((l) => !haveHeaders.has(`/${l}/blog/(.*)`))
    .map((l) => ({ source: `/${l}/blog/(.*)`, headers: [{ key: 'Content-Language', value: UI[l].hreflang }] }));
  if (newHeaders.length) {
    let at = -1;
    for (let i = 0; i < headers.length; i++) if (/Content-Language/.test(JSON.stringify(headers[i].headers))) at = i;
    headers.splice(at + 1, 0, ...newHeaders);
    fs.writeFileSync(path.join(ROOT, 'vercel.json'), JSON.stringify(vercel, null, 2) + '\n');
    console.log('  + vercel.json: added Content-Language headers for', newHeaders.map((h) => h.source).join(', '));
  }
} catch {
  /* vercel.json optional */
}

// Report posts whose hero/OG image is missing so the image step can fill them.
// A post with its own `ogImage` (AI hero art) never uses the generated PNG.
const missing = [...pillars, ...posts].filter((x) => !x.ogImage && !fs.existsSync(path.join(ROOT, `assets/og/${x.slug}.png`)));
if (missing.length) {
  console.log('\n  Hero/OG images missing for:', missing.map((x) => x.slug).join(', '));
  console.log('  Run: node blog-engine/generate-hero-image.mjs');
}
console.log('\nDone.');
