// Preview-only presentation. Never initialize production analytics on a design review.
const web = 'https://app.tryiro.com'
const apple = 'https://apps.apple.com/app/id6759628066'
const $ = (selector) => document.querySelector(selector)
const ios = /iPhone|iPad|iPod/i.test(navigator.userAgent)
const android = /android/i.test(navigator.userAgent)
const brand =
  '<a class="brand" href="#top"><img src="../assets/iro/brand-mark.webp" width="44" height="44" alt="">Iro AI</a>'
const nav = $('header')
nav.innerHTML = `<a class="skip" href="#main">Skip to content</a><nav class="wrap" aria-label="Main">${brand}
<div id="links">${Array.from(document.querySelectorAll('[data-nav]'), (s) => `<a href="#${s.id}">${s.dataset.nav}</a>`).join('')}<a href="https://tryiro.com/paths">All paths</a><a class="mobileLogin" href="${web}">Log in</a></div>
<a class="login" href="${web}">Log in</a><a class="btn" href="${web}">Start free <span>→</span></a>
<button id="menu" aria-label="Menu" aria-controls="links" aria-expanded="false"><i></i><i></i></button></nav>`
function toggleMenu(open) {
  $('#menu').setAttribute('aria-expanded', open)
  $('#links').classList.toggle('open', open)
}
$('#menu').onclick = () => {
  const open = !$('#links').classList.contains('open')
  toggleMenu(open)
  if (open) $('#links a').focus()
}
$('#links').onclick = () => toggleMenu(false)
nav.addEventListener('focusout', (e) => {
  if (e.relatedTarget && !nav.contains(e.relatedTarget)) toggleMenu(false)
})
document.addEventListener('click', (e) => {
  if (!nav.contains(e.target)) toggleMenu(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('#links').classList.contains('open')) {
    toggleMenu(false)
    $('#menu').focus()
  }
})
$('footer').innerHTML = `<div class="wrap"><div class="foot">${brand}
<a href="https://tryiro.com/quiz">AI rank quiz</a><a href="https://tryiro.com/blog">Blog</a><a href="https://tryiro.com/faq">FAQ</a><a href="https://tryiro.com/privacy">Privacy</a><a href="https://tryiro.com/terms">Terms</a>
<a href="${web}">Open web app →</a></div>
<nav class="review" aria-label="Design previews"><a href="index.html">Design studies</a><a href="valley.html">A · Valley</a><a href="practice.html">B · Practice</a><a href="field.html">C · Field Guide</a></nav></div>`
document.querySelectorAll('.start').forEach((a) => (a.href = web))
$('.end').insertAdjacentHTML(
  'beforeend',
  `<div class="actions"><a class="btn" href="${web}">Start free on web <span>→</span></a><a class="more" href="${android ? 'https://tryiro.com/#notifyForm' : apple}">${android ? 'Android updates' : 'Get the iPhone app'} →</a></div>
<small>First lesson free. Further access may require Iro Pro.<br>See the app for current plans and trial eligibility.</small>`,
)
if (ios) {
  document.querySelectorAll('header .btn,.start').forEach((el) => (el.href = apple))
}
const incoming = new URLSearchParams(location.search)
document.querySelectorAll('a[href]').forEach((a) => {
  const url = new URL(a.href)
  const place = a.closest('header')
    ? 'nav'
    : a.closest('footer')
      ? 'footer'
      : a.closest('.end')
        ? 'final'
        : a.closest('.hero')
          ? 'hero'
          : 'showcase'
  const cta =
    url.hostname === 'app.tryiro.com'
      ? 'web_app'
      : url.hostname === 'apps.apple.com'
        ? 'app_store'
        : url.pathname === '/quiz'
          ? 'quiz'
          : ''
  if (!cta) return
  if (cta !== 'quiz') {
    for (const key of [
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'utm_content',
      'utm_term',
      'gclid',
      'fbclid',
      'ttclid',
      'gad_source',
    ]) {
      const value =
        incoming.get(key) || { utm_source: 'website', utm_medium: 'cta', utm_campaign: place }[key]
      if (value) url.searchParams.set(key, value)
    }
    a.href = url.href
  }
  a.onclick = () => window.posthog?.capture('cta_clicked', { cta, placement: place })
})
// Approved English 4.0 web captures, unchanged. Sample state only.
const tour = $('#screen')?.closest('#tour')
if (tour) {
  const screen = $('#screen')
  tour.querySelectorAll('button').forEach((button) => {
    button.onclick = () => {
      tour.querySelectorAll('button').forEach((el) => el.setAttribute('aria-pressed', el === button))
      screen.alt = button.dataset.alt
      screen.src = '../assets/screens/' + button.dataset.screen + '.webp'
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
        screen.animate(
          [
            { opacity: 0.4, transform: 'translateY(7px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 280 },
        )
    }
  })
}
