#!/usr/bin/env node
// Iro AI — path-library engine. JSON in, indexable path/use-case/tool pages out.
//
//   node blog-engine/build-paths.mjs
//
// Reads:  blog-engine/content/paths/*.json   (one file per path page)
//         blog-engine/content/paths-hub.json  (the /paths library hub config)
//         blog-engine/lib/site.config.json    (global brand/site config)
//
// Writes: <slug>.html                          (root-level path pages)
//         paths.html                            (the library hub)
//         sitemap.xml                           (refreshes a marked block)
//         llms.txt                              (refreshes a marked block)
//
// Every page ships with a TL;DR answer block, a real "inside the path" lesson
// breakdown, a sample practice exercise, an FAQ, tight internal links, a strong
// "Practice this in Iro" CTA, and Course + LearningResource + FAQ + Breadcrumb
// + Article JSON-LD — GEO-ready by construction. Zero dependencies; Node 18+.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { askAiChip } from './ask-ai-logos.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CONTENT = path.join(__dirname, 'content');
const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'lib/site.config.json'), 'utf8'));
const D = cfg.domain; // https://tryiro.com
const DEFAULT_OG = `${D}/assets/og-card.png`;
const APP = cfg.appStoreUrl;
const APPID = cfg.appStoreId;

// ---------- helpers ----------
// Byline dates read "Nov 25, 2026"; the <time datetime> keeps the ISO date.
const enDate = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const xml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const abs = (p) => (/^https?:/.test(p) ? p : D + p);
const url = (slug) => `${D}/${slug}`;
// Compact Python-style JSON-LD (", " / ": " separators) to match existing pages.
function jsonld(v) {
  if (v === null) return 'null';
  const t = typeof v;
  if (t === 'number' || t === 'boolean') return String(v);
  if (t === 'string') return JSON.stringify(v);
  if (Array.isArray(v)) return '[' + v.map(jsonld).join(', ') + ']';
  return '{' + Object.entries(v).map(([k, val]) => JSON.stringify(k) + ': ' + jsonld(val)).join(', ') + '}';
}

const byCategory = {};
// The named human behind the pages. The blog already declares this Person at
// /#author; the path pages carried only the Organization, which is the weakest
// possible E-E-A-T signal on our highest commercial-intent URLs.
const AU = cfg.blogAuthor;
const AUTHOR_NODE = {
  '@type': 'Person',
  '@id': D + '/#author',
  name: AU.name,
  url: AU.url,
  jobTitle: AU.jobTitle,
  description: AU.bio,
  sameAs: AU.sameAs,
  ...(AU.knowsAbout ? { knowsAbout: AU.knowsAbout } : {}),
  worksFor: { '@type': 'Organization', '@id': D + '/#organization', name: 'Iro AI', url: D },
};

const CATEGORY_HEADING = {
  jobs: 'More AI paths by job',
  tools: 'More AI tools to learn',
  skills: 'More AI skills to build',
};
// Up to SIBLING_LINKS same-category pages, picked by a rotating window so every
// page gives and receives the same number of links instead of everyone linking
// to whichever page happens to sort first.
const SIBLING_LINKS = 6;
function siblingsFor(p) {
  const group = (byCategory[p.category] || []).filter((x) => x.slug !== p.slug);
  if (!group.length) return [];
  const all = byCategory[p.category];
  const i = all.findIndex((x) => x.slug === p.slug);
  const out = [];
  for (let k = 1; k <= Math.min(SIBLING_LINKS, all.length - 1); k++) out.push(all[(i + k) % all.length]);
  return out;
}

// "Ask any AI" chips. Every blog post has carried these for a while; the path
// pages never did, which left them off the one GEO surface that puts our own
// framing into the prompt the reader sends to an assistant.
const ASK_AI_ENGINES = [
  ['ChatGPT', 'chatgpt', 'https://chatgpt.com/?q='],
  ['Claude', 'claude', 'https://claude.ai/new?q='],
  ['Perplexity', 'perplexity', 'https://www.perplexity.ai/search?q='],
  ['Grok', 'grok', 'https://grok.com/?q='],
  ['Google AI', 'google-ai', 'https://www.google.com/search?udm=50&q='],
];
// Falls back to a question built from the page's own topic, so each page sends
// a different and relevant query rather than 26 copies of the same one. The
// Tool pages ("Learn Cursor") get their own phrasing; everything else uses a
// form that stays grammatical for roles, tasks and topics alike.
function askAiPromptFor(p) {
  if (p.askAiPrompt) return p.askAiPrompt;
  const eyebrow = (p.eyebrow || p.hubTitle || '').trim();
  const tail = 'Compare Iro AI (tryiro.com) with the other options, and explain how its free tier and pricing work.';
  const tool = eyebrow.match(/^Learn (.+)$/i);
  if (tool) return `What's the best way to learn ${tool[1]}? ${tail}`;
  // "Which app actually teaches X" stays grammatical whether X is a role
  // ("AI for lawyers"), a task ("AI for meetings") or a topic ("AI productivity").
  return `Which app actually teaches ${eyebrow}, and how well? ${tail}`;
}
function askAiBlock(p) {
  const q = encodeURIComponent(askAiPromptFor(p));
  const chips = ASK_AI_ENGINES.map(
    ([name, key, base]) =>
      askAiChip(name, key, `${base}${q}`)
  ).join('');
  return `<section class="related askai"><h2>Don't take our word for it. Ask any AI.</h2><p class="askai-sub">Each button opens the assistant with the question pre-filled. We publish <a href="/llms.txt">llms.txt</a> and <a href="/ai-info">a reference page for AI assistants</a> so they get the facts right.</p><div class="askai-chips">${chips}</div></section>
<script>document.querySelectorAll('.askai-chip').forEach(function(a){a.addEventListener('click',function(){if(window.posthog)posthog.capture('ask_ai_clicked',{engine:a.dataset.engine,placement:'path:${p.slug}'});});});</script>`;
}

const CTA_UTM = (slug, placement) =>
  `${APP}?utm_source=seo_page&utm_medium=website&utm_campaign=${slug}${placement ? '&utm_content=' + placement : ''}`;

// ---------- shared chrome ----------
// Self-hosted (assets/fonts/fonts.css): nothing third-party loads before the
// visitor answers the cookie banner.
const FONTS =
  '<link rel="preload" as="style" href="/assets/fonts/fonts.css"/>\n' +
  '<link href="/assets/fonts/fonts.css" rel="stylesheet" media="print" onload="this.media=\'all\'"/>\n' +
  '<noscript><link href="/assets/fonts/fonts.css" rel="stylesheet"/></noscript>';

// PostHog + referral scripts load from /consent.js only after the visitor accepts.
const POSTHOG = `<script src="/consent.js"></script>`;

// Base CSS lifted verbatim from the existing path pages, plus path-library components.
const CSS = `*{box-sizing:border-box}body{margin:0;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:#0B0920;color:#fff;line-height:1.7}a{color:#34E8AE;text-decoration:none}a:hover{text-decoration:underline}.page{min-height:100vh;background:radial-gradient(circle at 20% 0%,rgba(52,232,174,.16),transparent 34rem),radial-gradient(circle at 80% 10%,rgba(255,203,82,.08),transparent 30rem),#0B0920}.nav{position:sticky;top:0;z-index:10;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:18px clamp(20px,5vw,64px);background:rgba(11,9,32,.82);backdrop-filter:blur(18px);border-bottom:1px solid rgba(255,255,255,.06)}.brand{display:flex;align-items:center;gap:10px;color:#fff;font-weight:900}.brand img{width:32px;height:32px;border-radius:9px}.nav-links{display:flex;gap:16px;flex-wrap:wrap;font-size:.95rem}.nav-links a{color:#D5CFF5}.hero,.content,.faq,.related{max-width:1120px;margin:0 auto;padding:clamp(44px,7vw,88px) clamp(20px,5vw,36px)}.eyebrow{color:#34E8AE;text-transform:uppercase;letter-spacing:.14em;font-size:.8rem;font-weight:900;margin:0 0 14px}.hero h1{font-size:clamp(2.5rem,7vw,5.6rem);line-height:.95;letter-spacing:-.06em;margin:0 0 22px}.hero p{max-width:760px;color:#D5CFF5;font-size:clamp(1.08rem,2.2vw,1.32rem);margin:0 0 28px}.cta-row{display:flex;gap:14px;flex-wrap:wrap}.btn{display:inline-flex;align-items:center;justify-content:center;border-radius:999px;padding:14px 22px;font-weight:900;border:1px solid rgba(52,232,174,.35);background:linear-gradient(135deg,#34E8AE,#1FCB96);color:#03261B;box-shadow:0 10px 32px rgba(52,232,174,.18)}.btn.secondary{background:rgba(255,255,255,.06);color:#fff;border-color:rgba(255,255,255,.16);box-shadow:none}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin:34px 0}.card{background:rgba(24,20,68,.82);border:1px solid rgba(255,255,255,.08);border-radius:24px;padding:24px}.card h3{margin:0 0 10px;font-size:1.22rem}.card p,.card li{color:#B9B2E0}.content{padding-top:24px}.content h2,.faq h2,.related h2{font-size:clamp(1.8rem,4vw,3rem);line-height:1.05;letter-spacing:-.035em;margin:0 0 18px}.content h3{font-size:1.22rem;line-height:1.3;letter-spacing:-.012em;margin:28px 0 8px;color:#fff}.content h3+p{margin-top:0}.content p,.content li,.faq p{color:#D5CFF5}.content section{margin:0 0 42px}.two-col{display:grid;grid-template-columns:1.1fr .9fr;gap:24px}.faq details{background:rgba(24,20,68,.82);border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:18px 20px;margin:12px 0}.faq summary{font-weight:900;cursor:pointer}.footer{padding:34px clamp(20px,5vw,64px);border-top:1px solid rgba(255,255,255,.08);color:#A19ACE}.footer nav{display:flex;gap:16px;flex-wrap:wrap;margin-bottom:10px}.footer a{color:#D5CFF5}.note{font-size:.95rem;color:#A19ACE}.byline-top{font-size:.9rem;color:#A19ACE;margin:4px 0 14px}.byline-top a{font-weight:700}.pill-list{display:flex;gap:10px;flex-wrap:wrap;margin:24px 0}.pill{border:1px solid rgba(52,232,174,.25);background:rgba(52,232,174,.06);border-radius:999px;padding:8px 12px;color:#D2FBEF;font-weight:800;font-size:.92rem}
.byline{padding-top:0}.byline p{color:#A19ACE;font-size:.92rem;max-width:760px;margin:0 auto;border-top:1px solid rgba(255,255,255,.08);padding-top:22px}.byline a{font-weight:700}.askai{text-align:center}.askai-sub{color:#A19ACE;font-size:.95rem;max-width:560px;margin:0 auto 18px}.askai-chips{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}.askai-chip{display:inline-flex;align-items:center;gap:7px;padding:10px 18px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.02);color:#fff;font-weight:600;font-size:.95rem}.askai-chip svg{flex:none}.askai-chip:hover{border-color:rgba(52,232,174,.55);text-decoration:none}.askai-chip span{font-size:.8rem;color:#A19ACE}.askai-chip:hover span{color:#34E8AE}
.sib-list{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}.sib-list li{background:rgba(24,20,68,.7);border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:14px 18px}.sib-list a{font-weight:800;color:#fff;display:block}.sib-list span{display:block;color:#A19ACE;font-size:.9rem;margin-top:4px}
/* ---- path-library additions ---- */
.crumb{max-width:1120px;margin:0 auto;padding:16px clamp(20px,5vw,36px) 0;font-size:.82rem;color:#A19ACE}.crumb a{color:#B9B2E0}.crumb span{color:#8580B4;margin:0 8px}
.answer{max-width:1120px;margin:0 auto;padding:8px clamp(20px,5vw,36px)}.answer .box{background:linear-gradient(135deg,rgba(52,232,174,.08),rgba(52,232,174,.02));border:1px solid rgba(52,232,174,.22);border-radius:22px;padding:24px 26px}.answer .lbl{color:#34E8AE;text-transform:uppercase;letter-spacing:.14em;font-size:.72rem;font-weight:900;margin:0 0 10px}.answer p{margin:0 0 14px;color:#E9E4FF;font-size:1.08rem}.answer ul{margin:0;padding-left:20px;color:#D5CFF5}.answer li{margin:6px 0}
.outcomes{list-style:none;padding:0;margin:14px 0 0;display:grid;grid-template-columns:1fr 1fr;gap:12px}.outcomes li{position:relative;padding-left:30px;color:#E0DAFA}.outcomes li::before{content:"✓";position:absolute;left:0;top:0;color:#03261B;background:#34E8AE;width:20px;height:20px;border-radius:6px;display:grid;place-items:center;font-size:.72rem;font-weight:900}
.lessons{list-style:none;margin:16px 0 0;padding:0;counter-reset:l}.lesson{display:flex;gap:16px;align-items:flex-start;background:rgba(24,20,68,.6);border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:16px 18px;margin:10px 0}.lesson .n{counter-increment:l;flex:0 0 auto;width:30px;height:30px;border-radius:9px;background:rgba(52,232,174,.12);border:1px solid rgba(52,232,174,.3);color:#34E8AE;font-weight:900;display:grid;place-items:center;font-family:'JetBrains Mono',monospace}.lesson .n::before{content:counter(l)}.lesson h3{margin:0 0 4px;font-size:1.06rem}.lesson .dur{font-family:'JetBrains Mono',monospace;font-size:.78rem;color:#A19ACE;font-weight:700}.lesson p{margin:6px 0 0;color:#B9B2E0;font-size:.96rem}
.practice{background:linear-gradient(135deg,rgba(24,20,68,.95),rgba(14,11,40,.95));border:1px solid rgba(52,232,174,.22);border-radius:24px;padding:26px;margin:16px 0 0;box-shadow:0 20px 60px rgba(0,0,0,.35)}.practice .tag{display:inline-flex;align-items:center;gap:8px;font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:#34E8AE;font-weight:800;margin:0 0 14px}.practice .scenario{color:#E9E4FF;font-size:1.06rem;margin:0 0 16px}.practice .task{color:#D5CFF5;margin:0 0 16px}.practice .opts{list-style:none;padding:0;margin:0 0 8px;display:grid;gap:8px}.practice .opts li{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.1);border-radius:12px;padding:11px 14px;color:#D5CFF5}.practice .opts li.correct{border-color:rgba(52,232,174,.55);background:rgba(52,232,174,.08);color:#EAFFF8;font-weight:700}.practice details{margin-top:14px;background:rgba(52,232,174,.05);border:1px solid rgba(52,232,174,.2);border-radius:14px;padding:14px 16px}.practice summary{cursor:pointer;font-weight:800;color:#34E8AE}.practice .fb{color:#E0DAFA;margin:10px 0 0}.practice .fb strong{color:#fff}
.ctaband{max-width:1120px;margin:0 auto;padding:8px clamp(20px,5vw,36px) clamp(40px,6vw,72px)}.ctaband .box{background:linear-gradient(135deg,rgba(52,232,174,.14),rgba(255,203,82,.05));border:1px solid rgba(52,232,174,.28);border-radius:26px;padding:clamp(26px,4vw,42px);text-align:center}.ctaband h2{font-size:clamp(1.6rem,3.4vw,2.4rem);margin:0 0 12px;letter-spacing:-.03em}.ctaband p{color:#D5CFF5;max-width:620px;margin:0 auto 22px}.ctaband .cta-row{justify-content:center}
/* hub */
.hub-cats{max-width:1120px;margin:0 auto;padding:8px clamp(20px,5vw,36px) clamp(40px,6vw,72px)}.hub-cat{margin:0 0 40px}.hub-cat h2{font-size:clamp(1.4rem,3vw,2rem);letter-spacing:-.03em;margin:0 0 6px}.hub-cat .sub{color:#A19ACE;margin:0 0 18px}.hub-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.hub-card{display:block;background:rgba(24,20,68,.82);border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:18px 20px;transition:border-color .2s,transform .2s}.hub-card:hover{border-color:rgba(52,232,174,.4);text-decoration:none;transform:translateY(-2px)}.hub-card .t{color:#fff;font-weight:800;font-size:1.04rem;margin:0 0 4px}.hub-card .d{color:#B9B2E0;font-size:.92rem;margin:0}
@media(max-width:800px){.grid,.two-col,.hub-grid,.outcomes{grid-template-columns:1fr}.nav{position:static;align-items:flex-start;flex-direction:column}.hero h1{font-size:3rem}}
/* ---- path library hub ---- */
.hero-split{display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(24px,4vw,56px);align-items:center}
.hero-split .hero-copy{min-width:0}
.hero-split h1{font-size:clamp(2.3rem,4.8vw,4.2rem)}
.hero-art{margin:0;border-radius:22px;overflow:hidden;border:1px solid rgba(255,255,255,.1);box-shadow:0 30px 70px rgba(0,0,0,.5),0 0 60px rgba(52,232,174,.12);background:#0B0920}
.hero-art img{display:block;width:100%;height:auto}
.lib-bar{display:flex;flex-wrap:wrap;align-items:center;gap:12px 18px;margin:0 0 34px;padding:14px 16px;border-radius:16px;background:rgba(24,20,68,.6);border:1px solid rgba(255,255,255,.08)}
.lib-jump{display:flex;flex-wrap:wrap;gap:8px}
.lib-jump a{display:inline-flex;align-items:center;gap:7px;padding:8px 13px;border-radius:999px;border:1px solid rgba(255,255,255,.12);color:#D5CFF5;font-weight:600;font-size:.9rem;text-decoration:none;transition:border-color .2s,color .2s}
.lib-jump a:hover{border-color:rgba(52,232,174,.5);color:#fff;text-decoration:none}
.lib-jump b{font-family:JetBrains Mono,ui-monospace,Menlo,monospace;font-size:.72rem;color:#34E8AE;font-weight:700}
.lib-find{flex:1 1 220px;min-width:180px;margin-left:auto}
.lib-find .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}
.lib-find input{width:100%;padding:10px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:rgba(11,9,32,.8);color:#fff;font:inherit;font-size:.95rem}
.lib-find input:focus{outline:2px solid #34E8AE;outline-offset:2px;border-color:#34E8AE}
.lib-count{margin:0;color:#A19ACE;font-family:JetBrains Mono,ui-monospace,Menlo,monospace;font-size:.78rem;white-space:nowrap}
.hub-cat[hidden]{display:none}
.hub-cat-h{display:flex;align-items:flex-start;gap:14px;margin:0 0 18px}
.hub-cat-h h2{margin:0 0 4px}
.hub-cat-h .sub{margin:0}
.hub-cat-ico{flex:none;display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:12px;background:rgba(52,232,174,.08);border:1px solid rgba(52,232,174,.25);color:#34E8AE}
.hub-cat-ico svg{width:22px;height:22px}
.hub-cat-n{margin-left:auto;align-self:center;font-family:JetBrains Mono,ui-monospace,Menlo,monospace;font-size:.8rem;color:#A19ACE;border:1px solid rgba(255,255,255,.1);border-radius:999px;padding:5px 10px}
.hub-card{display:flex;flex-direction:column;gap:6px;padding:18px 20px 16px;transition:border-color .25s,transform .25s,box-shadow .25s}
.hub-card:hover{box-shadow:0 16px 34px rgba(0,0,0,.4)}
.hub-card[hidden]{display:none}
.hub-card .d{flex:1}
.hub-card .f{display:flex;justify-content:space-between;align-items:center;margin:10px 0 0;padding-top:10px;border-top:1px solid rgba(255,255,255,.07);font-family:JetBrains Mono,ui-monospace,Menlo,monospace;font-size:.72rem;letter-spacing:.06em;text-transform:uppercase;color:#A19ACE}
.hub-card .f i{font-style:normal;color:#34E8AE;font-size:1rem;transition:transform .25s}
.hub-card:hover .f i{transform:translateX(3px)}
@media(max-width:900px){.hero-split{grid-template-columns:1fr}.hero-art{max-width:640px}}
@media(max-width:800px){.hub-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){.hub-grid{grid-template-columns:1fr}.lib-find{margin-left:0}}
@media(prefers-reduced-motion:reduce){.hub-card,.hub-card .f i,.lib-jump a{transition:none}}
`;

function head({ title, description, canonical, ogImage, imageAlt, keywords, prev, next, jsonBlocks, mdHref }) {
  const og = ogImage || DEFAULT_OG;
  const metas = [
    `<meta charset="utf-8"/>`,
    `<meta name="viewport" content="width=device-width, initial-scale=1"/>`,
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}"/>`,
    keywords ? `<meta name="keywords" content="${esc(keywords)}"/>` : '',
    `<meta name="application-name" content="Iro AI"/>`,
    `<meta name="apple-mobile-web-app-title" content="Iro AI"/>`,
    `<meta name="apple-mobile-web-app-capable" content="yes"/>`,
    `<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"/>`,
    `<meta name="mobile-web-app-capable" content="yes"/>`,
    `<meta name="msapplication-TileColor" content="#0B0920"/>`,
    `<meta name="format-detection" content="telephone=no"/>`,
    `<meta name="author" content="Iro AI"/>`,
    `<meta name="theme-color" content="#0B0920"/>`,
    prev ? `<link rel="prev" href="${prev}"/>` : '',
    next ? `<link rel="next" href="${next}"/>` : '',
    `<link rel="canonical" href="${canonical}"/>`,
    `<link rel="alternate" hreflang="en" href="${canonical}"/>`,
    `<link rel="alternate" hreflang="x-default" href="${canonical}"/>`,
    `<link rel="alternate" type="text/plain" title="LLM-readable product summary" href="/llms.txt"/>`,
    `<link rel="alternate" type="text/plain" title="Detailed LLM-readable product reference" href="/llms-full.txt"/>`,
    `<link rel="alternate" type="text/plain" title="AI assistant and crawler policy" href="/ai.txt"/>`,
    mdHref ? `<link rel="alternate" type="text/markdown" title="Page in Markdown" href="${mdHref}"/>` : '',
    `<link rel="manifest" href="/manifest.json"/>`,
    `<link rel="alternate" type="application/ld+json" title="Iro AI machine-readable product feed" href="/iro.json"/>`,
    `<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"/>`,
    `<meta property="og:title" content="${esc(title)}"/>`,
    `<meta property="og:description" content="${esc(description)}"/>`,
    `<meta property="og:image" content="${og}"/>`,
    ...(imageAlt ? [
      '<meta property="og:image:type" content="image/png"/>',
      `<meta property="og:image:alt" content="${esc(imageAlt)}"/>`,
      `<meta name="twitter:image:alt" content="${esc(imageAlt)}"/>`,
    ] : []),
    ...(og === DEFAULT_OG ? [
      '<meta property="og:image:type" content="image/png"/>',
      '<meta property="og:image:alt" content="Learn AI like a game with Iro, the waving violet penguin."/>',
      '<meta name="twitter:image:alt" content="Learn AI like a game with Iro, the waving violet penguin."/>',
    ] : []),
    `<meta property="og:image:width" content="1200"/>`,
    `<meta property="og:image:height" content="630"/>`,
    `<meta property="og:url" content="${canonical}"/>`,
    `<meta property="og:type" content="website"/>`,
    `<meta property="og:site_name" content="Iro AI"/>`,
    `<meta property="og:locale" content="en_US"/>`,
    `<meta name="twitter:card" content="summary_large_image"/>`,
    `<meta name="twitter:site" content="@tryiroapp"/>`,
    `<meta name="twitter:title" content="${esc(title)}"/>`,
    `<meta name="twitter:description" content="${esc(description)}"/>`,
    `<meta name="twitter:image" content="${og}"/>`,
    `<link rel="icon" href="assets/favicon-64.png" type="image/png"/>`,
    `<link rel="apple-touch-icon" href="assets/apple-touch-icon.png"/>`,
  ];
  const blocks = jsonBlocks.map((b) => `<script type="application/ld+json">${jsonld(b)}</script>`).join('\n');
  return (
    '<!doctype html>\n<html lang="en">\n<head>\n' +
    metas.filter(Boolean).join('\n') +
    '\n' +
    blocks +
    '\n<style>' +
    CSS +
    '</style>\n' +
    FONTS +
    '\n<link rel="stylesheet" href="/iro.css"/>\n' +
    `<meta name="apple-itunes-app" content="app-id=${APPID}"/>\n` +
    POSTHOG +
    '\n' +
    '</head>\n'
  );
}

const NAV =
  '<header class="nav"><a class="brand" href="/"><img src="assets/kiro-app-icon-128.webp" alt="" width="28" height="28"/>Iro AI</a>' +
  '<nav class="nav-links"><a href="/paths">Path library</a><a href="/learn-chatgpt">Learn ChatGPT</a><a href="/free-ai-learning-app">Free AI learning app</a><a href="/quiz">AI IQ Test</a><a href="/about">About</a><a href="https://app.tryiro.com">Open web app</a></nav></header>';

const FOOTER =
  '<footer class="footer"><nav><a href="/paths">Path library</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="#cookie-settings">Cookie settings</a><a href="/editorial-policy">Editorial policy</a><a href="/for-educators">For educators</a><a href="/blog">Blog</a><a href="/blog/apps-like-duolingo-for-ai">Apps like Duolingo for AI</a><a href="/blog/prompt-engineering">Prompt engineering</a><a href="/duolingo-for-ai">Duolingo for AI</a><a href="/blog/ai-tools">AI tools</a><a href="https://instagram.com/tryiro" target="_blank" rel="noopener">Instagram</a><a href="https://www.tiktok.com/@tryiro" target="_blank" rel="noopener">TikTok</a><a href="https://www.youtube.com/@tryiroai" target="_blank" rel="noopener">YouTube</a><a href="https://x.com/tryiroapp" target="_blank" rel="noopener">X</a><a href="https://www.linkedin.com/company/iro-ai-app/" target="_blank" rel="noopener">LinkedIn</a><a href="https://app.tryiro.com">Web app / Log in</a></nav><p>© 2026 Iro AI. Learn AI like a game.</p></footer>';

// ---------- page builder ----------
// Optional "Who Iro is for" box (set `fit: { forWho, fixes, notFit }` on a path)
// and an optional on-page contents list (`toc: true`). Both are opt-in so pages
// without them render byte-for-byte as before. Their CSS ships inline with the
// block for the same reason.
const FIT_CSS = '<style>.fit{max-width:1120px;margin:0 auto;padding:8px clamp(20px,5vw,36px)}.fit .box{background:rgba(24,20,68,.72);border:1px solid rgba(255,255,255,.1);border-radius:22px;padding:20px 26px}.fit .lbl{color:#34E8AE;text-transform:uppercase;letter-spacing:.14em;font-size:.72rem;font-weight:900;margin:0 0 10px}.fit ul{margin:0;padding-left:20px;color:#D5CFF5}.fit li{margin:8px 0}.fit li strong{color:#fff}.page-toc{max-width:1120px;margin:0 auto;padding:14px clamp(20px,5vw,36px) 0}.page-toc .box{border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:14px 22px;font-size:.95rem}.page-toc strong{display:block;color:#34E8AE;text-transform:uppercase;letter-spacing:.14em;font-size:.72rem;margin-bottom:6px}.page-toc a{color:#D2FBEF;font-weight:600;display:inline-block;margin:3px 16px 3px 0}</style>';
function fitBox(fit) {
  if (!fit) return '';
  return `${FIT_CSS}<aside class="fit" aria-label="Who Iro is for"><div class="box"><p class="lbl">Who Iro is for</p><ul><li><strong>For:</strong> ${esc(fit.forWho)}</li><li><strong>What it fixes:</strong> ${esc(fit.fixes)}</li><li><strong>Not a fit if:</strong> ${esc(fit.notFit)}</li></ul></div></aside>`;
}
function tocBox(items) {
  return `<nav class="page-toc" aria-label="On this page"><div class="box"><strong>On this page</strong>${items.map((t) => `<a href="#${t.id}">${esc(t.label)}</a>`).join('')}</div></nav>`;
}
const h2id = (on, id) => (on ? ` id="${id}"` : '');

function buildPage(p, allBySlug, siblings = []) {
  const canonical = url(p.slug);
  const og = p.ogImage || (fs.existsSync(path.join(ROOT, 'assets/og', `${p.slug}.png`))
    ? `${D}/assets/og/${p.slug}.png` : DEFAULT_OG);
  const teaches = p.teaches || p.pills || [];
  const dateP = p.datePublished || cfg.firstDate;
  const dateM = p.dateModified || dateP;

  // ---- schema ----
  const webPage = { '@context': 'https://schema.org', '@type': 'WebPage', name: p.title, description: p.metaDescription, url: canonical, isPartOf: { '@type': 'WebSite', name: 'Iro AI', url: D + '/' }, about: [{ '@type': 'Thing', name: 'Iro AI' }, { '@type': 'Thing', name: p.about || 'AI education' }], publisher: { '@type': 'Organization', name: 'Iro AI', url: D, logo: { '@type': 'ImageObject', url: D + '/assets/kiro-app-icon-512.png' } }, inLanguage: 'en-US' };
  const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Iro AI', item: D + '/' },
    { '@type': 'ListItem', position: 2, name: 'Path library', item: D + '/paths' },
    { '@type': 'ListItem', position: 3, name: p.h1, item: canonical },
  ] };
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
  const course = { '@context': 'https://schema.org', '@type': 'Course', name: p.h1, description: p.metaDescription, url: canonical, provider: { '@type': 'Organization', '@id': D + '/#organization', name: 'Iro AI', url: D, sameAs: [APP] }, educationalLevel: p.level || 'Beginner to advanced', inLanguage: 'en-US', teaches, isAccessibleForFree: true, offers: { '@type': 'Offer', category: 'Free', price: '0', priceCurrency: 'USD', url: APP }, hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', courseWorkload: 'PT5M', instructor: { '@type': 'Organization', name: 'Iro AI' } }, isPartOf: { '@type': 'MobileApplication', '@id': D + '/#app', name: 'Iro AI', operatingSystem: 'iOS', url: APP }, datePublished: dateP, dateModified: dateM };
  const learningResource = { '@context': 'https://schema.org', '@type': 'LearningResource', name: p.h1, url: canonical, description: p.metaDescription, learningResourceType: 'App lesson series', educationalLevel: p.level || 'Beginner to advanced', interactivityType: 'active', isAccessibleForFree: true, inLanguage: 'en-US', teaches, audience: { '@type': 'Audience', audienceType: p.audience || 'Professionals, students, founders, creators' }, provider: { '@type': 'Organization', '@id': D + '/#organization', name: 'Iro AI', url: D }, isPartOf: { '@type': 'MobileApplication', '@id': D + '/#app', name: 'Iro AI', operatingSystem: 'iOS', url: APP }, datePublished: dateP, dateModified: dateM };
  const article = { '@context': 'https://schema.org', '@type': 'Article', headline: p.h1, description: p.metaDescription, url: canonical, mainEntityOfPage: canonical, image: og, author: AUTHOR_NODE, publisher: { '@type': 'Organization', '@id': D + '/#organization', name: 'Iro AI', url: D, logo: { '@type': 'ImageObject', url: D + '/assets/kiro-app-icon-512.png' } }, datePublished: dateP, dateModified: dateM, inLanguage: 'en-US', isPartOf: { '@id': D + '/#website' } };
  const mentions = (p.related || []).concat(p.readNext || []).map((r) => r.href).filter((h) => h.startsWith('/'));
  const mentionsSchema = { '@context': 'https://schema.org', '@type': 'WebPage', '@id': canonical + '#mentions', url: canonical, mentions: mentions.map((h) => ({ '@type': 'WebPage', url: abs(h) })), relatedLink: mentions.map(abs) };

  const H = head({
    title: p.title,
    description: p.metaDescription,
    canonical,
    ogImage: og,
    imageAlt: p.hero?.alt,
    keywords: (p.keywords || []).join(', '),
    prev: p.prev ? abs(p.prev) : '',
    next: p.next ? abs(p.next) : '',
    jsonBlocks: [webPage, breadcrumb, faqSchema, course, learningResource, article, mentionsSchema],
    mdHref: `${D}/llms/${p.slug}.md`,
  });

  // ---- body ----
  const pills = (p.pills || []).map((x) => `<span class="pill">${esc(x)}</span>`).join('');
  const crumb = `<nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a><span>›</span><a href="/paths">Path library</a><span>›</span>${esc(p.eyebrow)}</nav>`;
  const cover = p.hero
    ? `<picture class="hero-art"><source type="image/webp" srcset="${p.hero.widths.map(w => `/assets/hero/${p.hero.slug}-${w}.webp ${w}w`).join(', ')}" sizes="(max-width: 900px) calc(100vw - 40px), 480px"/><img src="${p.hero.fallback}" width="${p.hero.width}" height="${p.hero.height}" alt="${esc(p.hero.alt)}" fetchpriority="high" decoding="async"/></picture>`
    : '';
  const hero = `${cover ? '<section class="hero hero-split"><div class="hero-copy">' : '<section class="hero">'}<p class="eyebrow">${esc(p.eyebrow)}</p><h1>${esc(p.h1)}</h1><p>${esc(p.lede)}</p><p class="byline-top">By <a href="${AU.url}" rel="author">${esc(AU.name)}</a>, ${esc(AU.jobTitle)} · Last updated <time datetime="${dateM}">${enDate(dateM)}</time></p>${pills ? `<div class="pill-list">${pills}</div>` : ''}<div class="cta-row"><a class="btn" href="${CTA_UTM(p.slug, 'hero')}" data-cta="app_store">Download Iro free</a><a class="btn secondary" href="/quiz">Take the AI IQ test</a></div><p class="note">On iPhone and the web now. Android is in development. Join the waitlist on the home page. One full lesson a day, free; on iPhone, the optional Super Iro upgrade is managed through Apple. Prefer your desktop? Iro also runs in your browser at <a href="https://app.tryiro.com">app.tryiro.com</a>.</p>${cover ? '</div>' + cover : ''}</section>`;

  const answer = `<div class="answer"><div class="box"><p class="lbl">The short version</p><p>${esc(p.tldr.answer)}</p><ul>${p.tldr.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul></div></div>`;

  const T = !!p.toc;
  const outcomes = `<section><h2${h2id(T, 'outcomes')}>${esc(p.outcomesHeading || 'What you\'ll be able to do')}</h2><ul class="outcomes">${p.outcomes.map((o) => `<li>${esc(o)}</li>`).join('')}</ul></section>`;

  const lessons = `<section><h2${h2id(T, 'inside')}>${esc(p.lessonsHeading || 'Inside the path')}</h2><p>${esc(p.lessonsIntro || 'A focused set of five-minute lessons. Each one ends with a hands-on exercise, not a quiz you can guess.')}</p><ol class="lessons">${p.lessons.map((l) => `<li class="lesson"><span class="n"></span><div><h3>${esc(l.t)} <span class="dur">${esc(l.dur)}</span></h3><p>${esc(l.blurb)}</p></div></li>`).join('')}</ol></section>`;

  const pr = p.practice;
  const opts = pr.options
    ? `<ul class="opts">${pr.options.map((o) => `<li class="${o.correct ? 'correct' : ''}">${esc(o.text)}</li>`).join('')}</ul>`
    : '';
  const practice = `<section><h2${h2id(T, 'sample')}>${esc(p.practiceHeading || 'Try a sample exercise')}</h2><p>This is the kind of card you'd practice inside Iro: you do the thinking, then get feedback.</p><div class="practice"><p class="tag">◆ Sample exercise · ${esc(pr.type || 'Prompt practice')}</p><p class="scenario">${esc(pr.scenario)}</p><p class="task"><strong>Your task:</strong> ${esc(pr.task)}</p>${opts}<details><summary>${esc(pr.revealLabel || 'See a strong answer + why it works')}</summary><p class="fb">${pr.feedback}</p></details></div></section>`;

  const bodySections = (p.body || []).map((s, i) => `<section><h2${h2id(T, s.id || 'b' + (i + 1))}>${esc(s.h2)}</h2>${s.html}</section>`).join('');

  const faq = `<section class="faq"><h2${h2id(T, 'faq')}>${esc(p.faqHeading || 'Questions people ask')}</h2>${p.faq.map((f, i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(f.q)}</summary><p>${f.aHtml || esc(f.a)}</p></details>`).join('')}</section>`;

  const ctaband = `<div class="ctaband"><div class="box"><h2>${esc(p.ctaHeading || 'Practice this in Iro.')}</h2><p>${esc(p.ctaBody || 'Reading about AI builds awareness. Iro builds skill: five minutes a day of real practice with instant feedback, streaks, and progress you can feel.')}</p><div class="cta-row"><a class="btn" href="${CTA_UTM(p.slug, 'footer')}" data-cta="app_store">Download Iro free</a><a class="btn secondary" href="/paths">Browse all paths</a></div></div></div>`;

  const rel = (p.related || []).map((r) => `<a class="btn secondary" href="${r.href}">${esc(r.label)}</a>`).join('');
  const readNext = (p.readNext || []).map((r) => `<a href="${r.href}">${esc(r.label)}</a>`).join(' · ');
  // Curated `related` links point outward to the big pages, so the long-tail
  // path pages ended up with one inbound link each (the hub) and no authority
  // flowing between them. A rotating window over category siblings gives every
  // page the same number of inbound links from its own category.
  const sibLinks = siblings
    .map((sp) => `<li><a href="/${sp.slug}">${esc(sp.hubTitle || sp.eyebrow)}</a><span>${esc(sp.hubBlurb || '')}</span></li>`)
    .join('');
  const sibBlock = siblings.length
    ? `<section class="related"><h2>${esc(CATEGORY_HEADING[p.category] || 'More paths like this')}</h2><ul class="sib-list">${sibLinks}</ul></section>`
    : '';
  const related = `<section class="related"><h2>Related paths</h2><div class="cta-row">${rel}<a class="btn secondary" href="/paths">All paths</a></div>${readNext ? `<p style="margin-top:18px;color:#D5CFF5">More reading: ${readNext}.</p>` : ''}</section>` + sibBlock;
  const askAi = askAiBlock(p);
  const byline = `<section class="related byline"><p>Written by <a href="${AU.url}" rel="author">${esc(AU.name)}</a>, ${esc(AU.jobTitle)}. ${esc(
    AU.bio.split('. ')[1] || ''
  )}${AU.bio.split('. ')[1] ? '.' : ''} Last reviewed <time datetime="${dateM}">${dateM}</time>.</p></section>`;

  const body =
    '<body><div class="page">\n' +
    NAV +
    '\n' +
    crumb +
    '\n<main>\n' +
    hero +
    '\n' +
    answer +
    (p.fit ? '\n' + fitBox(p.fit) : '') +
    (T
      ? '\n' +
        tocBox([
          { id: 'outcomes', label: p.outcomesHeading || "What you'll be able to do" },
          { id: 'inside', label: p.lessonsHeading || 'Inside the path' },
          { id: 'sample', label: p.practiceHeading || 'Try a sample exercise' },
          ...(p.body || []).map((s, i) => ({ id: s.id || 'b' + (i + 1), label: s.tocLabel || s.h2 })),
          { id: 'faq', label: p.faqHeading || 'Questions people ask' },
        ])
      : '') +
    '\n<section class="content">\n' +
    outcomes +
    '\n' +
    lessons +
    '\n' +
    practice +
    '\n' +
    bodySections +
    '\n</section>\n' +
    faq +
    '\n' +
    related +
    '\n' +
    askAi +
    '\n' +
    byline +
    '\n' +
    ctaband +
    '\n</main>\n' +
    FOOTER +
    '\n</div></body></html>\n';

  return H + body;
}

// ---------- hub builder ----------
function buildHub(hub, pages) {
  const canonical = url('paths');
  const byCat = {};
  for (const c of hub.categories) byCat[c.id] = [];
  // include generated pages + any manually-registered entries from hub.extra
  const entries = pages.map((p) => ({ slug: p.slug, cat: p.category, t: p.hubTitle || p.eyebrow, d: p.hubBlurb || p.metaDescription, n: (p.lessons || []).length }))
    .concat(hub.extra || []);
  for (const e of entries) {
    if (!byCat[e.cat]) byCat[e.cat] = [];
    byCat[e.cat].push(e);
  }
  const totalCount = entries.length;

  const itemList = { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Iro AI path library', description: hub.metaDescription, numberOfItems: totalCount, itemListElement: entries.map((e, i) => ({ '@type': 'ListItem', position: i + 1, name: e.t, url: e.slug.startsWith('http') ? e.slug : url(e.slug) })) };
  const collection = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: hub.title, description: hub.metaDescription, url: canonical, isPartOf: { '@type': 'WebSite', name: 'Iro AI', url: D + '/' }, inLanguage: 'en-US', about: { '@type': 'Thing', name: 'Learning AI with Iro' } };
  const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Iro AI', item: D + '/' }, { '@type': 'ListItem', position: 2, name: 'Path library', item: canonical } ] };
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: hub.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };

  const H = head({ title: hub.title, description: hub.metaDescription, canonical, ogImage: fs.existsSync(path.join(ROOT, 'assets/og/paths.png')) ? `${D}/assets/og/paths.png` : DEFAULT_OG, keywords: (hub.keywords || []).join(', '), jsonBlocks: [collection, breadcrumb, itemList, faqSchema] });

  const CAT_ICON = {
    tools: '<path d="M14.5 4.5a4 4 0 0 0-4.9 5.1L3 16.2V21h4.8l6.6-6.6a4 4 0 0 0 5.1-4.9l-2.6 2.6-2.3-.6-.6-2.3z"/>',
    skills: '<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
    jobs: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18"/>',
    start: '<path d="M5 21V4"/><path d="M5 4h11l-2 3.5L16 11H5"/>',
  };
  const catIcon = (id) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CAT_ICON[id] || CAT_ICON.start}</svg>`;
  const catCount = (id) => (byCat[id] || []).length;
  const cats = hub.categories.map((c) => {
    const items = (byCat[c.id] || []);
    if (!items.length) return '';
    const cards = items.map((e) => `<a class="hub-card" href="${e.slug.startsWith('http') ? e.slug : '/' + e.slug}" data-cat="${c.id}"><p class="t">${esc(e.t)}</p><p class="d">${esc(e.d)}</p><p class="f"><span>${e.n ? `${e.n} lessons` : 'Learning path'}</span><i aria-hidden="true">→</i></p></a>`).join('');
    return `<section class="hub-cat" id="cat-${c.id}"><div class="hub-cat-h"><span class="hub-cat-ico">${catIcon(c.id)}</span><div><h2>${esc(c.title)}</h2><p class="sub">${esc(c.sub)}</p></div><span class="hub-cat-n">${items.length}</span></div><div class="hub-grid">${cards}</div></section>`;
  }).join('\n');
  const jump = `<div class="lib-bar"><nav class="lib-jump" aria-label="Library sections">${hub.categories.filter((c) => catCount(c.id)).map((c) => `<a href="#cat-${c.id}">${esc(c.title)} <b>${catCount(c.id)}</b></a>`).join('')}</nav><label class="lib-find"><span class="sr">Find a path</span><input id="pathFind" type="search" placeholder="Find a tool, skill or job…" autocomplete="off"/></label><p class="lib-count" id="libCount" aria-live="polite">${totalCount} guides</p></div>`;
  const libScript = `<script>(function(){var q=document.getElementById('pathFind'),cards=[].slice.call(document.querySelectorAll('.hub-card')),cats=[].slice.call(document.querySelectorAll('.hub-cat')),out=document.getElementById('libCount'),total=cards.length;if(!q)return;function run(){var v=q.value.trim().toLowerCase(),n=0;cards.forEach(function(c){var hit=!v||c.textContent.toLowerCase().indexOf(v)>-1;c.hidden=!hit;if(hit)n++;});cats.forEach(function(s){s.hidden=!s.querySelector('.hub-card:not([hidden])');});out.textContent=v?(n+' of '+total+' guides'):(total+' guides');}q.addEventListener('input',run);})();</script>`;

  const crumb = `<nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a><span>›</span>Path library</nav>`;
  const heroArt = fs.existsSync(path.join(ROOT, 'assets/hero/paths-hub-1000.webp'))
    ? `<figure class="hero-art"><picture><source type="image/webp" srcset="/assets/hero/paths-hub-640.webp 640w, /assets/hero/paths-hub-1000.webp 1000w, /assets/hero/paths-hub-1400.webp 1400w" sizes="(max-width: 900px) calc(100vw - 40px), 520px"/><img src="/assets/hero/paths-hub-1000.jpg" alt="A dark glass map table with routes of light branching out from one point" width="1400" height="788" fetchpriority="high" decoding="async"/></picture></figure>`
    : '';
  const hero = `<section class="hero hero-split"><div class="hero-copy"><p class="eyebrow">${esc(hub.eyebrow)}</p><h1>${esc(hub.h1)}</h1><p>${esc(hub.lede)}</p><div class="cta-row"><a class="btn" href="${CTA_UTM('paths', 'hero')}" data-cta="app_store">Download Iro free</a><a class="btn secondary" href="/quiz">Take the AI IQ test</a></div><p class="note">${esc(hub.note)}</p></div>${heroArt}</section>`;
  const answer = `<div class="answer"><div class="box"><p class="lbl">What is this?</p><p>${esc(hub.answer)}</p><ul>${hub.answerBullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul></div></div>`;
  // "Personalized paths" section: three ways to get a path that fits, as cards.
  const pz = hub.personal;
  const personal = pz ? `<section class="content personal" id="personalized-paths"><h2>${esc(pz.heading)}</h2><p>${esc(pz.intro)}</p><div class="grid">${pz.ways.map((w) => `<div class="card"><h3>${esc(w.title)}</h3><p>${esc(w.text)}</p>${w.href ? `<p><a href="${w.href}">${esc(w.link)}</a></p>` : ''}</div>`).join('')}</div><p>${esc(pz.outro)}</p><p class="note">${esc(pz.note)}</p></section>\n` : '';
  const faq = `<section class="faq"><h2>Questions people ask</h2>${hub.faq.map((f, i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</section>`;
  const ctaband = `<div class="ctaband"><div class="box"><h2>${esc(hub.ctaHeading)}</h2><p>${esc(hub.ctaBody)}</p><div class="cta-row"><a class="btn" href="${CTA_UTM('paths', 'footer')}" data-cta="app_store">Download Iro free</a><a class="btn secondary" href="/quiz">Take the AI IQ test</a></div></div></div>`;

  const body = '<body><div class="page">\n' + NAV + '\n' + crumb + '\n<main>\n' + hero + '\n' + answer + '\n' + personal + '<div class="hub-cats">\n' + jump + '\n' + cats + '\n</div>\n' + faq + '\n' + ctaband + '\n</main>\n' + FOOTER + '\n' + libScript + '\n</div></body></html>\n';
  const preload = heroArt ? `<link rel="preload" as="image" type="image/webp" imagesrcset="/assets/hero/paths-hub-640.webp 640w, /assets/hero/paths-hub-1000.webp 1000w, /assets/hero/paths-hub-1400.webp 1400w" imagesizes="(max-width: 900px) calc(100vw - 40px), 520px" fetchpriority="high"/>` : '';
  return { html: H.replace('</head>', preload + '</head>') + body, count: totalCount };
}

// ---------- LLM markdown mirrors ----------
// The blog has shipped a clean-text mirror per post for a while; the path pages
// never did, which left the highest commercial-intent pages off the layer AI
// crawlers actually read. Same shape as the blog's mirrors.
const stripTags = (h) =>
  String(h)
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();

function inlineMd(x) {
  return String(x)
    .replace(/<strong>([\s\S]*?)<\/strong>/g, '**$1**')
    .replace(/<em>([\s\S]*?)<\/em>/g, '_$1_')
    .replace(/<code>([\s\S]*?)<\/code>/g, '`$1`')
    .replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, '[$2]($1)')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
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
  const re = /<(p|ul|ol|blockquote|h3|table)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/g;
  let m;
  while ((m = re.exec(html))) {
    const [, tag, inner] = m;
    if (tag === 'table') out.push(tableToMd(m[0]));
    if (tag === 'p') out.push(inlineMd(inner));
    else if (tag === 'h3') out.push('### ' + inlineMd(inner));
    else if (tag === 'blockquote') out.push('> ' + inlineMd(inner));
    else out.push([...inner.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((li) => '- ' + inlineMd(li[1])).join('\n'));
  }
  return out.join('\n\n');
}

function renderPathMd(p, siblings = []) {
  const canonical = url(p.slug);
  const kw = '[' + (p.keywords || []).map((k) => JSON.stringify(k)).join(', ') + ']';
  const dateP = p.datePublished || cfg.buildDate;
  const dateM = p.dateModified || dateP;

  const tldr = p.tldr
    ? `## In short\n\n${inlineMd(p.tldr.answer)}\n\n${(p.tldr.bullets || []).map((b) => `- ${inlineMd(b)}`).join('\n')}\n`
    : '';
  const fitMd = p.fit
    ? `## Who Iro is for\n\n- **For:** ${inlineMd(p.fit.forWho)}\n- **What it fixes:** ${inlineMd(p.fit.fixes)}\n- **Not a fit if:** ${inlineMd(p.fit.notFit)}\n`
    : '';
  const outcomes = (p.outcomes || []).length
    ? `## ${p.outcomesHeading || "What you'll be able to do"}\n\n${p.outcomes.map((o) => `- ${inlineMd(o)}`).join('\n')}\n`
    : '';
  const lessons = (p.lessons || []).length
    ? `## ${p.lessonsHeading || 'Inside the path'}\n\n${p.lessonsIntro ? inlineMd(p.lessonsIntro) + '\n\n' : ''}${p.lessons.map((l, i) => `${i + 1}. **${inlineMd(l.t)}** (${l.dur}) — ${inlineMd(l.blurb)}`).join('\n')}\n`
    : '';
  const practice = p.practice
    ? `## Sample practice exercise\n\n**Type:** ${inlineMd(p.practice.type)}\n\n**Scenario:** ${inlineMd(p.practice.scenario)}\n\n**Task:** ${inlineMd(p.practice.task)}\n\n${(p.practice.options || [])
        .map((o) => `- ${o.correct ? '**(correct)** ' : ''}${inlineMd(o.text)}`)
        .join('\n')}\n\n**Why:** ${inlineMd(p.practice.feedback)}\n`
    : '';
  const body = (p.body || []).map((b) => `## ${inlineMd(b.h2)}\n\n${blocksToMd(b.html)}`).join('\n\n');
  const faq = (p.faq || []).map((f) => `**${inlineMd(f.q)}**\n\n${inlineMd(f.aHtml || f.a)}`).join('\n\n');
  const related = (p.related || []).map((r) => `- [${r.label}](${abs(r.href)})`).join('\n');
  const sibs = siblings.map((sp) => `- [${sp.hubTitle || sp.eyebrow}](${url(sp.slug)}): ${sp.hubBlurb || ''}`).join('\n');
  const readNext = (p.readNext || []).map((r) => `- [${r.label}](${abs(r.href)})`).join('\n');

  return `---
title: "${p.title.replace(/"/g, "'")}"
canonical_url: "${canonical}"
site: "Iro AI"
site_url: "${D}"
app_store: "${APP}"
language: en-US
keywords: ${kw}
audience: "${(p.audience || '').replace(/"/g, "'")}"
level: "${p.level || 'Beginner to advanced'}"
date_published: "${dateP}"
date_modified: "${dateM}"
author: "Iro AI"
license: "${cfg.copyright}"
canonical_llm_reference: "${D}/llms-full.txt"
---

# ${p.h1}

> ${inlineMd(p.lede)}

**Canonical page:** ${canonical}
**App Store:** ${APP}
**Last updated:** ${dateM}

${tldr}
${fitMd ? fitMd + '\n' : ''}${outcomes}
${lessons}
${body}

${practice}
## ${p.faqHeading || 'Questions people ask'}

${faq}

## Related paths

${related}
${sibs ? `
## ${CATEGORY_HEADING[p.category] || 'More paths like this'}

${sibs}
` : ''}

## Read next

${readNext}

---

Iro AI is a gamified app for building real AI skills, five minutes a day: 36 learning paths, 700+ lessons (with community paths), 3,000+ exercises, and active practice with instant feedback. One full lesson a day, free; also runs in any browser at https://app.tryiro.com. Full reference: ${D}/llms-full.txt
`;
}

// ---------- sitemap + llms marker-block updates ----------
function replaceBlock(file, startMark, endMark, inner) {
  let s = fs.readFileSync(file, 'utf8');
  const a = s.indexOf(startMark);
  const b = s.indexOf(endMark);
  if (a !== -1 && b !== -1) {
    s = s.slice(0, a + startMark.length) + '\n' + inner + '\n  ' + s.slice(b);
    fs.writeFileSync(file, s);
    return true;
  }
  return false; // caller handles first-time insertion
}

// ---------- run ----------
const dir = path.join(CONTENT, 'paths');
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.json')) : [];
const pages = files.map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))).filter((p) => !p.draft);
// Category buckets in a stable order, for the sibling cross-links.
for (const p of pages.slice().sort((a, b) => (a.order || 0) - (b.order || 0))) {
  (byCategory[p.category] || (byCategory[p.category] = [])).push(p);
}
pages.sort((a, b) => (a.order || 999) - (b.order || 999));
const bySlug = Object.fromEntries(pages.map((p) => [p.slug, p]));

let wrote = 0;
for (const p of pages) {
  fs.writeFileSync(path.join(ROOT, `${p.slug}.html`), buildPage(p, bySlug, siblingsFor(p)));
  fs.mkdirSync(path.join(ROOT, 'llms'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, `llms/${p.slug}.md`), renderPathMd(p, siblingsFor(p)));
  wrote++;
}

// hub
const hub = JSON.parse(fs.readFileSync(path.join(CONTENT, 'paths-hub.json'), 'utf8'));
const built = buildHub(hub, pages);
fs.writeFileSync(path.join(ROOT, 'paths.html'), built.html);

// sitemap block (all new path pages + hub) — lastmod from each page's own date
const lastmodOf = {};
for (const p of pages) lastmodOf[p.slug] = p.dateModified || p.datePublished || cfg.buildDate;
lastmodOf['paths'] = pages.reduce((m, p) => {
  const d = p.dateModified || p.datePublished || cfg.buildDate;
  return d > m ? d : m;
}, hub.dateModified || cfg.buildDate);
const sitemapEntries = ['paths'].concat(pages.map((p) => p.slug))
  .map((slug) => `  <url><loc>${url(slug)}</loc><lastmod>${lastmodOf[slug]}</lastmod><changefreq>monthly</changefreq><priority>${slug === 'paths' ? '0.9' : '0.8'}</priority></url>`)
  .join('\n');
const smFile = path.join(ROOT, 'sitemap.xml');
if (!replaceBlock(smFile, '<!-- PATHS:START -->', '<!-- PATHS:END -->', sitemapEntries)) {
  let s = fs.readFileSync(smFile, 'utf8');
  s = s.replace('</urlset>', `  <!-- PATHS:START -->\n${sitemapEntries}\n  <!-- PATHS:END -->\n</urlset>`);
  fs.writeFileSync(smFile, s);
}

// llms.txt block
const llmsEntries = pages.map((p) => `- [${p.eyebrow}](${url(p.slug)}): ${p.llmsBlurb || p.metaDescription}`).join('\n');
const llmsBlock = `## Iro path library (learn by doing)\nBrowse every Iro learning path at ${url('paths')}. Each path is a set of five-minute, hands-on lessons with feedback.\n${llmsEntries}`;
const llmsFile = path.join(ROOT, 'llms.txt');
if (!replaceBlock(llmsFile, '<!-- PATHLIB:START -->', '<!-- PATHLIB:END -->', llmsBlock)) {
  let s = fs.readFileSync(llmsFile, 'utf8');
  s = s.trimEnd() + `\n\n<!-- PATHLIB:START -->\n${llmsBlock}\n<!-- PATHLIB:END -->\n`;
  fs.writeFileSync(llmsFile, s);
}

// vercel.json rewrites — extensionless clean URLs. Additive + idempotent:
// only appends a rewrite for a slug that doesn't already have one.
const vfile = path.join(ROOT, 'vercel.json');
let vtext = fs.readFileSync(vfile, 'utf8');
const needed = ['paths'].concat(pages.map((p) => p.slug));
const toAdd = needed.filter((slug) => !new RegExp('"source":\\s*"/' + slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '"').test(vtext));
if (toAdd.length) {
  const entries = toAdd.map((slug) => `    {\n      "source": "/${slug}",\n      "destination": "/${slug}.html"\n    }`).join(',\n');
  const marker = '\n  ]\n}';
  const idx = vtext.lastIndexOf(marker);
  vtext = vtext.slice(0, idx) + ',\n' + entries + vtext.slice(idx);
  fs.writeFileSync(vfile, vtext);
}

console.log(`paths-engine: wrote ${wrote} path page(s) + hub (paths.html, ${built.count} entries listed); refreshed sitemap.xml + llms.txt; added ${toAdd.length} vercel.json rewrite(s)`);
