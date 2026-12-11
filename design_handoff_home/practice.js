// A family of curves acts as a visual progress cue after each answer.
for (let i = 0; i < 62; i++) {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  path.setAttribute(
    'd',
    `M-50 ${85 + i * 5} C190 ${660 - i * 8} 380 ${-20 + i * 13} 730 390 S1220 ${675 - i * 12} 1490 ${95 + i * 5}`,
  )
  path.setAttribute('stroke', `hsl(${247 + i / 2} 92% ${61 + i / 3}% / ${0.26 + i / 140})`)
  $('#waves').append(path)
}
const rounds = [
  [
    'Prompt writing',
    'You need a project update for your boss. Which prompt gives AI better direction?',
    [
      'Write a clear, professional update about this project.',
      'Use these notes to list progress, risks and next steps in 100 words.',
    ],
    1,
    'The second prompt names a source, a structure and a length. “Professional” only sets the tone.',
  ],
  [
    'Fact checking',
    'The draft says “on budget.” Your notes only mention timing. What should you do?',
    ['Remove the claim until you check the budget.', 'Soften the wording to “probably on budget.”'],
    0,
    'A softer claim still needs evidence. Verify the budget with a reliable source first.',
  ],
  [
    'Editing',
    'Your boss has one minute. How can AI make the decision easier to spot?',
    [
      'Put the decision first, then list two trade-offs from the notes.',
      'Shorten every sentence and make the tone more confident.',
    ],
    0,
    'Lead with what the reader needs to decide. Short sentences alone can still bury the point.',
  ],
]
let step = 0
const next = $('#next'),
  statusLine = $('.response [role=status]')
function showRound() {
  const [topic, title, answers, key, why] = rounds[step]
  $('#topic').textContent = topic
  $('#task h2').textContent = title
  $('#count').textContent = '0' + (step + 1) + ' / 03'
  document.querySelectorAll('.meter i').forEach((el, i) => el.classList.toggle('lit', i <= step))
  $('#answers').replaceChildren()
  next.disabled = true
  next.textContent = step === rounds.length - 1 ? 'Finish →' : 'Continue →'
  statusLine.textContent = 'Pick an answer to see why.'
  $('#task img').src = '../assets/iro/bronze-wave.webp'
  answers.forEach((answer, i) => {
    const button = document.createElement('button')
    button.innerHTML = '<b>' + 'AB'[i] + '</b>' + answer
    button.onclick = () => {
      document.querySelectorAll('#answers button').forEach((el, j) => {
        el.setAttribute('aria-pressed', j === i)
        el.className = j === key ? 'right' : j === i ? 'wrong' : ''
      })
      statusLine.textContent = (key === i ? 'Correct. ' : 'Almost. ') + why
      $('#task img').src = '../assets/iro/bronze-' + (key === i ? 'cheer' : 'rest') + '.webp'
      next.disabled = false
      $('#waves').style.transform = 'translateY(' + -25 * (step + 1) + 'px)'
    }
    $('#answers').append(button)
  })
}
next.onclick = () => {
  if (++step === rounds.length) {
    $('#task h2').textContent = 'You’ve practiced a three-step review.'
    $('#topic').textContent = 'Sample complete'
    $('#answers').innerHTML =
      '<p>Set the brief. Check the facts. Lead with the decision.</p><a class="btn" href="' +
      $('header .btn').href +
      '">Start learning free →</a>'
    $('#answers a').onclick = () =>
      window.posthog?.capture('cta_clicked', { cta: ios ? 'app_store' : 'web_app', placement: 'hero' })
    next.textContent = 'Play again'
    statusLine.textContent = 'Try a full lesson in Iro.'
  } else {
    if (step > rounds.length) {
      step = 0
      next.textContent = 'Continue →'
      $('#waves').style.transform = ''
    }
    showRound()
  }
  $('#task h2').focus({ preventScroll: true })
}
showRound()
const modes = document.querySelectorAll('.modes button')
const original = [$('#prompt').textContent, $('#result').textContent]
modes.forEach(
  (button, i) =>
    (button.onclick = () => {
      modes.forEach((el) => el.setAttribute('aria-pressed', el === button))
      $('#prompt').textContent = i
        ? '“Invite testers to try our private beta. Don’t imply a public release.”'
        : original[0]
      $('#result').textContent = i
        ? 'Want an early look? Reply to join our private beta and tell us what to improve.'
        : original[1]
    }),
)
