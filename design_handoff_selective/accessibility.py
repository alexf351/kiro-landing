"""Shared non-experimental corrections, kept distinct from product treatments."""
def accessibility(html):
    return (html
        .replace('aria-label="Language: English"', 'aria-label="EN – Language: English"')
        .replace('id="rv">', 'id="rv" tabindex="0" role="region" aria-label="Scroll App Store reviews">')
        .replace('<div class="featured">', '<div class="featured" role="region" aria-label="Product directories">')
        .replace('</head>', '''<style>
          @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
          #ask-ai p a {text-decoration:underline;text-underline-offset:3px}
          #rv:focus-visible {outline:3px solid var(--accent);outline-offset:4px}
        </style></head>'''))
