"""Apply the simplified hero only to explicit design previews."""
import re


def simplify_hero(html):
    start = html.index('<header class="hero ')
    end = html.index('</header>', start)
    hero = html[start:end].replace('hero-world"', 'hero-world calm-hero"', 1)
    hero = re.sub(r'        <p class="hero-badge">.*?</p>\n', '', hero)
    hero = hero.replace(' &mdash; start today, free. Get notified when the app drops:', '.')
    # Keep the existing tracking attributes, store link, QR destination and Android form.
    qr = re.search(r'<img src="assets/qr/[^>]+>', hero).group()
    web = re.search(r'<a class="hero-web-link"[^>]+>', hero).group()
    rating = re.search(r'<span class="hero-trust-txt"><b>.*?</span>', hero).group()
    rating = rating.replace(' on the ', ' <span class="rating-prefix">on the </span>')
    learners = re.search(r'<span class="hero-trust-txt"><b>[^<]+</b> learners</span>', hero).group()
    offer = re.search(r'<span class="hero-trust-txt">Free to start</span>', hero).group()
    a = hero.index('          <a class="btn btn-ghost')
    b = hero.index('      </div>\n    </div>\n    <div class="hero-vis"', a)
    hero = hero[:a] + f'''          <button type="button" class="scan-trigger" aria-label="Show QR code for iPhone" aria-haspopup="dialog" aria-controls="scan-dialog" title="Scan with your iPhone">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM14 13v4h4v4m-5-1v2m8-9v3m0 3v3M1 12h5m6-11v4m0 3v4H9"/></svg>
          </button>
          {web}Start on web <span aria-hidden="true">→</span></a>
          <a class="hero-quiz" href="/quiz"><span>Take the AI <span class="quiz-rank">rank </span>quiz</span> <span aria-hidden="true">→</span></a>
        </div>
        <div class="hero-trust">
          <span class="stars" aria-hidden="true">★</span>
          {rating}<span class="sep"></span>{learners}<span class="sep"></span>{offer}
        </div>
        <dialog id="scan-dialog" aria-labelledby="scan-title">
          <h2 id="scan-title">Get Iro on your iPhone</h2>
          <p>Scan with your iPhone camera to open the App Store.</p>
          {qr}
          <button type="button" autofocus>Close</button>
        </dialog>
''' + hero[b:]
    # The phone already shows streak and rank. Keep the small XP cue.
    hero = re.sub(r'      <div class="hud hud-(streak|rank)".*?</div>\n', '', hero)
    return html[:start] + hero + html[end:]
