// One bottom-of-page download banner, shared by the blog generator and the
// hand-written landing pages. The HTML fragment is identical everywhere; the
// only thing that changes is the headline, chosen from the page's variant.
//
// Buttons carry no script of their own. /consent.js sends the existing
// cta_clicked event (cta: app_store | web_app, placement: "bottom-banner")
// for any App Store / app.tryiro.com link inside .iro-banner, and only after
// the visitor has accepted, because PostHog is never loaded before that.

export const BANNER_SUB =
  'One full lesson a day, free · iPhone and any browser · ★ 4.7 on the US App Store · 178 ratings worldwide · 4,500+ learners';

// The star rating is the US App Store's (4.7 when checked on 2026-12-23); the count is ratings
// across all storefronts (178 on 2026-12-30). Keep the two apart: never write the US rating next to the
// worldwide count as if one produced the other.
// "4,500+ learners" is Alex's number and wording (set 2026-12-30). Do not present it as active or
// verified users, and check with Alex before changing it or using it anywhere new.
// "One full lesson a day, free" is Alex's wording for free access on iPhone and on the web
// (set 2026-12-24). All paths are open; never write that all lessons are free.

const HEADLINES = {
  switch: 'Still want to get good at AI?',
  habit: 'Keep a streak that actually makes you better at AI.',
  tool: 'Get fluent in the tools you already use, in 5 minutes a day.',
  prompt: 'Write prompts that work the first time, in 5 minutes a day.',
  default: 'Get genuinely good at ChatGPT, Claude and Gemini, in 5 minutes a day.',
};

export function bannerVariant(slug) {
  if (/(^|-)(cancel|alternatives)(-|$)/.test(slug) || /(^|-)vs(-|$)/.test(slug)) return 'switch';
  if (slug.includes('duolingo') || slug.includes('microlearning')) return 'habit';
  if (/^(learn|how-to-use)-/.test(slug)) return 'tool';
  if (slug.includes('prompt')) return 'prompt';
  return 'default';
}

// slug is the page slug used as the utm_campaign, matching the other CTAs.
// `text` swaps in translated copy for a translated blog post (blog-engine/i18n/blog-ui.json):
// { headlines: {variant: ...}, sub, store, web, alt }. Without it the output is unchanged.
export function bottomBanner({ variant = 'default', slug, image = '/assets/screens/learning-path.webp', text = null } = {}) {
  const headline = text ? text.headlines[variant] || text.headlines.default : HEADLINES[variant] || HEADLINES.default;
  const campaign = encodeURIComponent(slug);
  const store = `https://apps.apple.com/app/id6759628066?utm_source=blog&utm_medium=bottom_banner&utm_campaign=${campaign}`;
  const web = `https://app.tryiro.com/?utm_source=blog&utm_medium=bottom_banner&utm_campaign=${campaign}`;
  return `<aside class="iro-banner" data-variant="${variant}">
<img class="iro-banner-shot" src="${image}" alt="${text ? text.alt : 'The Iro AI learning path on an iPhone'}" width="900" height="1951" loading="lazy" decoding="async"/>
<div class="iro-banner-copy">
<p class="iro-banner-h">${headline}</p>
<p class="iro-banner-sub">${text ? text.sub : BANNER_SUB}</p>
<div class="cta-row">
<a class="btn" data-placement="bottom-banner" href="${store}">${text ? text.store : 'Download on the App Store'}</a>
<a class="btn secondary" data-placement="bottom-banner" href="${web}">${text ? text.web : 'Start free in your browser'}</a>
</div>
</div>
</aside>`;
}
