const drafts = [
  [
    'Write an invitation to a repair café.',
    'Join us for a fantastic community event. Something for everyone!',
    'There’s no reason to go yet. Tell AI who’s invited and what they can bring.',
  ],
  [
    'Invite neighbors to Saturday’s repair café. Volunteers will help mend torn clothes.',
    'Torn jeans? Bring them to the town hall at 10 this Saturday for help from a volunteer.',
    'Where did the time and place come from? Ask for placeholders instead of guesses.',
  ],
  [
    'Invite neighbors to mend clothes with volunteers on Saturday. Use brackets for missing details.',
    'Torn jeans? Bring them to [venue] this Saturday at [time]. A volunteer will help you mend them.',
    'Now you can see what’s missing. Confirm the details and fill in the blanks before you send.',
  ],
]
const tabs = document.querySelectorAll('.selector button')
function revise(i) {
  tabs.forEach((el, j) => el.setAttribute('aria-pressed', i === j))
  ;['#prompt', '#reply', '#comment'].forEach((id, k) => ($(id).textContent = drafts[i][k]))
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    $('#reply').animate(
      [
        { opacity: 0.4, transform: 'translateY(6px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 300 },
    )
}
tabs.forEach((el, i) => (el.onclick = () => revise(i)))
revise(0)
// Mobile readers can use touch, the keyboard or the two page controls.
const spread = $('.spread')
spread.insertAdjacentHTML(
  'beforebegin',
  '<div class="turn"><button aria-label="Previous page">←</button><span role="status"></span><button aria-label="Next page">→</button></div>',
)
const arrows = document.querySelectorAll('.turn button')
const pages = Array.from(spread.children)
function updatePages() {
  const i = Math.round((spread.scrollLeft / (spread.scrollWidth - spread.clientWidth)) * 2) || 0
  arrows[0].disabled = i === 0
  arrows[1].disabled = i === 2
  $('.turn span').textContent = i + 1 + ' / 3'
}
arrows.forEach(
  (button, i) =>
    (button.onclick = () =>
      spread.scrollBy({
        left: (i ? 1 : -1) * (pages[1].offsetLeft - pages[0].offsetLeft),
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      })),
)
spread.onscroll = updatePages
window.addEventListener('resize', updatePages)
updatePages()
