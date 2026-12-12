"""Build a portable control and separate treatments from the root homepage."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import re
from accessibility import accessibility
from hero import simplify_hero

here = Path(__file__).resolve().parent
repo = here.parent
out = here / "Iro-Selective.zip"
original = (repo / "index.html").read_text()
versions = {"control": "", "baseline": "", "academy": "academy", "lesson": "lesson",
            "tour": "tour", "hero": "hero", "index": "hero lesson academy"}


def portable(html):
    # Private review never sends analytics, posts a waitlist entry or loads third-party badges.
    # Keep the production link attribution scripts and destinations, including internal pages.
    html = re.sub(r'<meta name="robots"[^>]+>', '<meta name="robots" content="noindex,nofollow,noarchive">', html)
    html = re.sub(r'<script src="/consent.js"[^>]*></script>', '', html)
    html = re.sub(r'<link (?:rel="dns-prefetch"|rel="manifest"|rel="preconnect")[^>]*>', '', html)
    html = re.sub(r'<img src="https://[^>]+?alt="([^"]+)"[^>]*>', r'<span>\1</span>', html)
    html = html.replace('href="/assets/', 'href="assets/').replace("'/assets/", "'assets/")
    html = re.sub(r'href="/(?!/)', 'href="https://tryiro.com/', html)
    return html.replace('</head>', '''<script>
document.addEventListener("submit",function(e){
  e.preventDefault(); e.stopImmediatePropagation();
  alert("Private preview. No information was sent.");
},true);
</script></head>''')


def page(name, groups):
    html = original
    if name != "control":
        html = accessibility(html)
    if 'hero' in groups:
        html = simplify_hero(html)
    if groups:
        html = html.replace('</head>', '<link rel="stylesheet" href="preview.css"></head>')
        marker = '<script>\n/* Tag every App Store link'
        assert html.count(marker) == 1
        html = html.replace(marker, f'<script src="preview.js" data-tests="{groups}"></script>\n' + marker)
        # The existing photo stack should pause when it is covered by a dedicated view.
        if 'tour' in groups:
            html = html.replace('if (inView && !hovering) go(1);',
                                "if (inView && !hovering && !stack.closest('[hidden]') && !section.contains(document.activeElement) && !document.querySelector('dialog[open]')) go(1);")
    return portable(html)


paths = set(re.findall(r'assets/[\w./-]+', original))
files = {repo / p for p in paths if (repo / p).is_file() and '/og/' not in p}
for directory in ('assets/fonts', 'assets/iro/motion'):
    files.update((repo / directory).glob('*'))
with ZipFile(out, 'w', ZIP_DEFLATED) as z:
    for file in sorted(files):
        if file.name == 'fonts.css':
            z.writestr('assets/fonts/fonts.css', file.read_text().replace('/assets/fonts/', ''))
        else:
            z.write(file, file.relative_to(repo))
    for name, groups in versions.items():
        z.writestr(name + '.html', page(name, groups))
    for file in [here / 'preview.css', here / 'preview.js', here / 'review.html', *sorted((here / 'media').glob('*'))]:
        z.write(file, file.relative_to(here))
    z.writestr('START.txt', '''Extract everything. Open review.html for the comparisons, or index.html for the combined preview.
For full mascot motion, or if your browser blocks local files, run this from the extracted folder.
python3 -m http.server 3052 --bind 127.0.0.1
Visit http://127.0.0.1:3052/review.html
The separate tour uses local recordings. Outbound links open real sites. All variants retain production offer text for comparison.
''')
with ZipFile(out) as z:
    assert z.testzip() is None
    for key, groups in versions.items():
        document = z.read(key + '.html').decode()
        assert 'noindex,nofollow,noarchive' in document
        assert 'src="/consent.js"' not in document
        assert document.count('application/ld+json') == original.count('application/ld+json')
        # No offer or metadata experiments. Compare the actual production sections.
        for start, end in [('<header ', '</header>'), ('<section id="pricing"', '</section>'),
                           ('<section id="faq"', '</section>'), ('<section class="final"', '</section>')]:
            def part(page):
                return page[page.index(start):page.index(end, page.index(start))]
            reference = original
            if start == '<header ' and 'hero' in groups:
                reference = simplify_hero(original)
                for token in ['Free to start', 'https://apps.apple.com/app/id6759628066',
                              'https://app.tryiro.com', 'id="androidForm"', 'assets/qr/download-iphone.svg']:
                    assert part(document).count(token) == part(original).count(token) > 0
                # Preserve all three quiz entry points, including the hero.
                assert document.count('href="https://tryiro.com/quiz"') == 3
            assert part(document) == part(portable(reference))
        for pattern in [r'<p class="hero-sub">.*?</p>', r'<span class="hero-trust-txt"><b>[^<]+</b> learners</span>']:
            assert re.search(pattern, document).group() == re.search(pattern, original).group()
        assert re.findall(r'<script type="application/ld\+json">.*?</script>', document, re.S) == re.findall(
            r'<script type="application/ld\+json">.*?</script>', original, re.S)
        if groups:
            assert f'data-tests="{groups}"' in document
        else:
            assert 'src="preview.js"' not in document
    assert {f for f in z.namelist() if f.endswith('.mp4')} == {
        'media/ask-iro-visual-light.mp4', 'media/ask-iro-quiz-dark.mp4'
    }
    print(len(z.namelist()), 'entries verified,', out.stat().st_size, 'bytes')
