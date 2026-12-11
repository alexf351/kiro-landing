const $ = (s) => document.querySelector(s)
const all = (s) => Array.from(document.querySelectorAll(s))
const motion = () => !matchMedia('(prefers-reduced-motion:reduce)').matches
function reveal(el) {
  if (motion())
    el.animate(
      [
        { opacity: 0.45, transform: 'translateY(6px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 240 },
    )
}
function nav(open) {
  $('#menu').classList.toggle('visible', open)
  $('#toggle').setAttribute('aria-expanded', open)
  if (open) $('#menu a').focus()
}
$('#toggle').onclick = () => nav(!$('#menu').classList.contains('visible'))
document.addEventListener('click', (e) => {
  if (!e.target.closest('#toggle')) nav(false)
})
document.addEventListener('focusin', (e) => {
  if (!e.target.closest('header')) nav(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('#menu').classList.contains('visible')) {
    nav(false)
    $('#toggle').focus()
  }
})
// Public preview only. Use the site's outbound destinations and campaign keys.
const ua = navigator.userAgent
const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
const embedded =
  /Instagram|FBAN|FBAV|FBIOS|FB_IAB|FB4A|BytedanceWebview|ByteLocale|musical_ly|aweme|trill|TikTok|Snapchat|Pinterest|LinkedInApp|Twitter|\bLine\//i.test(
    ua,
  )
const params = new URLSearchParams(location.search)
all('[data-go],[data-store],[data-web],a[href$="/quiz"]').forEach((a) => {
  const store = a.hasAttribute('data-store') || (ios && a.hasAttribute('data-go'))
  const quiz = a.pathname === '/quiz'
  const placement = a.closest('header')
    ? 'nav'
    : a.closest('footer')
      ? 'footer'
      : {
          hero: 'hero',
          lesson: 'showcase',
          learn: 'showcase',
          train: 'world',
          progress: 'proof',
          faq: 'faq',
        }[a.closest('section')?.id] || 'final'
  if (store) a.href = embedded ? 'https://tryiro.com/download' : 'https://apps.apple.com/app/id6759628066'
  const u = new URL(a.href)
  const defaults = { utm_source: 'website', utm_medium: 'cta', utm_campaign: placement }
  for (const key of [
    ...Object.keys(defaults),
    'utm_content',
    'utm_term',
    'gclid',
    'fbclid',
    'ttclid',
    'gad_source',
  ]) {
    const value = params.get(key) || defaults[key]
    if (value && !quiz) u.searchParams.set(key, value)
  }
  a.href = u.href
  a.addEventListener('click', () =>
    window.posthog?.capture('cta_clicked', {
      cta: quiz ? 'quiz' : store ? 'app_store' : 'web_app',
      placement,
    }),
  )
})
// iPhone leads with Apple's badge. On other devices the browser comes first.
if (!ios) all('.stores').forEach((group) => group.prepend(group.querySelector('[data-web]')))
all('a[data-go]').forEach((a) =>
  a.setAttribute('aria-label', a.textContent.trim() + (ios ? ' on the App Store' : ' on the web')),
)
function choices(selector, labels, render, select, initial = 0) {
  const group = $(selector)
  labels.forEach((label, i) => {
    const button = document.createElement('button')
    button.innerHTML = render(label, i)
    button.onclick = () => {
      Array.from(group.children).forEach((el) => el.setAttribute('aria-pressed', el === button))
      select(label, i, button)
    }
    group.append(button)
  })
  if (initial !== null) group.children[initial].click()
}
const tools = {
  ChatGPT: 'Turn rough meeting notes into a follow-up with owners and deadlines.',
  Claude: 'Compare long documents and trace a conclusion back to the source.',
  Gemini: 'Bring an image and a written brief into the same conversation.',
  Perplexity: 'Research a question and check the sources behind an answer.',
  Copilot: 'Draft a project update from the material you already have.',
}
choices(
  '#toolsList',
  Object.keys(tools),
  (name) => `<img width="32" height="32" src="../../assets/${name.toLowerCase()}-96.webp" alt="">${name}`,
  (name) => {
    $('#toolTip').textContent = tools[name]
    reveal($('#toolTip'))
  },
)

// A local exercise. No persistence, scoring service or entitlement changes.
const rounds = [
  {
    question: 'Which phrase did AI add without evidence?',
    options: ['Mina', 'will send the revised proposal', 'on Friday', 'at 9 a.m.'],
    key: 3,
    feedback: [
      'The notes name Mina. Look for a detail that wasn’t recorded.',
      'The notes confirm the task. Check the timing.',
      'Friday is confirmed. Does the draft get more specific?',
      'Exactly. Friday is confirmed, but the time is still open. A precise detail can be completely invented.',
    ],
  },
  {
    question: 'What would you add to your prompt?',
    options: [
      'Make it sound confident and precise.',
      'Use only the notes. Mark missing details as unconfirmed.',
      'Choose the most likely time based on a typical workday.',
    ],
    key: 1,
    feedback: [
      'That changes the tone. It still leaves room to invent a time.',
      'Yes. You gave AI a source and a rule for gaps. Now check the revised draft against your notes.',
      'A plausible time is still a guess. Tell AI what to do when a fact is missing.',
    ],
  },
]
let step = 0
const next = $('#next')
function lesson(focus) {
  const root = $('#exerciseContent'),
    round = rounds[step]
  $('#counter').textContent = step === 2 ? 'Complete' : '0' + (step + 1) + ' / 02'
  $('progress').value = Math.min(step + 1, 2)
  $('.hint img').src = '../../assets/iro/bronze-' + (round ? 'rest' : 'cheer') + '.webp'
  $('#takeaway').hidden = $('#handoff').hidden = !!round
  next.disabled = !!round
  if (round) $('#handoff').before(next)
  else $('#handoff').after(next)
  next.textContent = ['Continue', 'See the revision', 'Try again'][step]
  $('#feedback').textContent = [
    'Select a phrase in the draft.',
    'Choose a rule that keeps missing facts visible.',
    'You caught the guess and fixed the prompt. The date stays. The invented time is gone.',
  ][step]
  root.innerHTML = '<h3 tabindex="-1">' + (round?.question || 'A draft you can verify.') + '</h3>'
  if (round) {
    const zone = document.createElement('div')
    zone.id = 'answers'
    zone.className = step ? 'rules' : 'draft'
    root.append(zone)
    choices(
      '#answers',
      round.options,
      (s) => s,
      (_, i, btn) => {
        const correct = i === round.key
        btn.dataset.correct = correct
        $('#feedback').textContent = round.feedback[i]
        next.disabled = !correct
        $('.hint img').src = '../../assets/iro/bronze-' + (correct ? 'cheer' : 'rest') + '.webp'
      },
      null,
    )
  } else {
    root.insertAdjacentHTML(
      'beforeend',
      '<p class="fixed">Mina will send the revised proposal on Friday. <mark>Time to be confirmed.</mark></p><a href="#learn" class="under">See how Iro teaches →</a>',
    )
  }
  if (focus) {
    root.querySelector('h3').focus({ preventScroll: true })
    if ($('.exercise').getBoundingClientRect().top < 0) $('.exercise').scrollIntoView({ block: 'start' })
    reveal(root)
  }
}
next.onclick = () => {
  step = (step + 1) % 3
  lesson(true)
}
lesson(false)
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('#template').textContent)
    $('#feedback').textContent = 'Prompt copied. Paste your notes below it in your next chat.'
  } catch {
    const range = document.createRange()
    range.selectNodeContents($('#template'))
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    $('#feedback').textContent = 'Prompt selected. Use your device’s Copy command.'
  }
}

// Each media choice updates the full screen and the accompanying control together.
const examples = {
  diagram: [
    'media/coach.webp',
    'Iro diagrams how an AI agent works',
    'ask-iro-visual-light',
    'Watch Iro explain',
  ],
  quiz: [
    'media/ask-iro-quiz-dark.jpg',
    'Iro quizzes a learner on the context window',
    'ask-iro-quiz-dark',
    'Play the quiz demo',
  ],
  advice: [
    '../../assets/screens/ask-iro.webp',
    'Iro suggests practice based on learning history',
    'ask-iro',
    'Read the conversation',
  ],
  input: [
    'media/interview.webp',
    'Create Studio asks about previous experience',
    'create-path-full-light',
    'Watch the full build',
  ],
  plan: [
    'media/goal.webp',
    'Create Studio previews the outline and level',
    'create-build-reveal-light',
    'Watch the lessons take shape',
  ],
  result: [
    'media/path.webp',
    'Three custom lessons on surfing',
    'create-path-full-light',
    'Watch the full build',
  ],
}
all('.feature').forEach((section) => {
  const buttons = Array.from(section.querySelectorAll('[data-mode]'))
  const image = section.querySelector('.device img')
  const play = section.querySelector('.watch')
  buttons.forEach(
    (button) =>
      (button.onclick = () => {
        buttons.forEach((other) => other.setAttribute('aria-pressed', button === other))
        const [src, alt, id, label] = examples[button.dataset.mode]
        image.src = src
        image.alt = alt
        play.innerHTML = '<i class="play"></i>' + label
        section.querySelectorAll('.stage button').forEach((el) => {
          delete el.dataset.clip
          delete el.dataset.screen
          el.dataset[id === 'ask-iro' ? 'screen' : 'clip'] = id
          el.setAttribute('aria-label', label)
        })
        section.querySelector('[role=status]').textContent = alt
        reveal(image)
      }),
  )
})
// Native scroll snapping keeps touch swipes and tab navigation available.
all('.showcase').forEach((box, index) => {
  const rail = box.querySelector('.rail')
  const items = Array.from(rail.children)
  const controls = document.createElement('div')
  controls.className = 'pickers'
  controls.setAttribute('role', 'group')
  controls.setAttribute('aria-label', index ? 'Select a training station' : 'Choose a learning demo')
  rail.id = 'tour-' + index
  const tabs = items.map((item, i) => {
    const button = document.createElement('button')
    button.textContent = index ? item.querySelector('h3').textContent : ['Paths', 'Concepts', 'Exercises'][i]
    button.setAttribute('aria-controls', rail.id)
    button.onclick = (event) =>
      rail.scrollTo({
        left: item.offsetLeft - items[0].offsetLeft,
        behavior: event.detail && motion() ? 'smooth' : 'instant',
      })
    controls.append(button)
    return button
  })
  box.prepend(controls)
  const mobile = matchMedia('(max-width: 760px)')
  function sync() {
    const nearest = Math.round(rail.scrollLeft / (items[1].offsetLeft - items[0].offsetLeft))
    tabs.forEach((btn, i) => {
      const active = nearest === i
      // Tab from the mobile selectors into the visible replay, skipping offscreen buttons.
      items[i].querySelector('.reel').tabIndex = !mobile.matches || active ? 0 : -1
      if (btn.getAttribute('aria-pressed') === String(active)) return
      btn.setAttribute('aria-pressed', active)
      items[i].classList.toggle('current', active)
    })
  }
  rail.addEventListener('scroll', sync, { passive: true })
  window.addEventListener('resize', sync)
  sync()
})
const addedClips = [
  'world-map-claude-light',
  'match-pairs-light',
  'ask-iro-quiz-dark',
  'create-path-full-light',
]
const clips = {
  'world-map-claude-light': [
    'Follow a Claude path',
    'Move between lessons in the Claude world. Sample progress.',
  ],
  'match-pairs-light': ['Match tools to tasks', 'A learner pairs tools with tasks and checks the result.'],
  'ask-iro-quiz-dark': [
    'Ask Iro · Check your understanding',
    'Iro asks questions about AI memory, explains the answers and reviews the score. Example session.',
  ],
  'create-path-full-light': [
    'Create Studio · From goal to lessons',
    'The learner chooses surfing, gives their experience level and reviews a personalized three-lesson path. Sample session.',
  ],
  'training-grounds-lab-light': [
    'Training Grounds',
    'Explore the map and enter Prompt Lab. Sample progress.',
  ],
  'prompt-lab-compare-light': [
    'Prompt Lab',
    'A specific request replaces a vague one. Example AI output and simulated scores.',
  ],
  'image-lab-light': [
    'Image Lab',
    'A description of a vintage camera becomes an image. Recorded sample output.',
  ],
  'prompt-library-light': [
    'Prompt Library',
    'Browse templates, filter by topic and choose a prompt to adapt.',
  ],
  'duel-rounds-dark': [
    'Duels',
    'A learner chooses prompts against the clock. Simulated opponent and scores.',
  ],
  'brief-figure-light': [
    'AI memory and context',
    'An interactive figure shows earlier messages dropping out of the context window as new ones arrive.',
  ],
  'podcast-player-light': [
    'Podcast mode',
    'The lesson player offers playback speed, seeking and a shortcut to exercises. This recording is silent.',
  ],
  'ai-news-light': [
    'AI News',
    'A recorded weekly briefing shows stories with practice questions. These are archived examples.',
  ],
  'ask-iro-visual-light': [
    'Ask Iro',
    'A learner asks about agents. Iro illustrates the steps in an agent loop and offers follow-up help.',
  ],
  'create-build-reveal-light': [
    'Create Studio',
    'A goal about learning to surf becomes a series of tailored lessons. Sample path.',
  ],
  'gear-unlock-light': [
    'Avatar gear',
    'A learner unlocks the Core Visor and can equip it on their avatar. Sample progress.',
  ],
  'chest-epic-light': ['Reward chest', 'An epic chest opens to reveal in-app rewards. Sample progress.'],
}
const screens = {
  'ask-iro': ['Ask Iro', 'A coaching suggestion based on a learner’s skill history. Example progress.'],
  'create-path': ['Create Studio', 'A goal about growing a small business starts a custom learning path.'],
  'operator-build': [
    'Your Operator',
    'Track strategy, research, prompting, execution, automation and writing. Sample skills and progress.',
  ],
  certificate: ['Shareable certificate', 'A sample completion certificate for the AI Foundations path.'],
}
const dialog = $('dialog')
all('[data-clip],[data-screen]').forEach(
  (btn) =>
    (btn.onclick = () => {
      const { clip, screen } = btn.dataset
      const [title, desc] = clip ? clips[clip] : screens[screen]
      $('#caption').textContent = title
      $('#description').textContent = desc
      const media = document.createElement(clip ? 'video' : 'img')
      if (clip) {
        media.controls = true
        media.playsInline = true
        media.muted = true
        media.src = (addedClips.includes(clip) ? 'media/' : '../summit/media/') + clip + '.mp4'
        media.setAttribute('aria-label', title + ' silent demonstration')
        media.setAttribute('aria-describedby', 'description')
        media.onerror = () => ($('#description').textContent = 'Video playback unavailable. ' + desc)
      } else {
        media.src = '../../assets/screens/' + screen + '.webp'
        media.alt = title
      }
      $('#player').replaceChildren(media)
      dialog.showModal()
      $('#close').focus({ preventScroll: true })
      if (clip) media.play().catch(() => {})
    }),
)
$('#close').onclick = () => dialog.close()
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close()
}
dialog.onclose = () => {
  if (!dialog.open) {
    $('#player video')?.pause()
    $('#player').replaceChildren()
  }
}

const ranks = ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Iridescent']
choices(
  '#rankList',
  ranks,
  (name, i) =>
    `<img loading="lazy" src="../../assets/iro/${name.toLowerCase()}-rest.webp" width="58" height="58" alt="${name}">`,
  (name, i) => {
    const img = $('#rank')
    img.src = '../../assets/iro/' + name.toLowerCase() + '-rest.webp'
    img.alt = 'Iro in ' + name + ' rank gear'
    $('#rankName').textContent =
      name +
      '  ·  ' +
      [0, 600, 1650, 3300, 6900, 15000][i].toLocaleString('en-US') +
      ' XP  ·  Tier ' +
      (i + 1) +
      ' of 6'
    reveal(img)
  },
  2,
)
const paths = Object.values(curriculum).flat()
$('#count').textContent = paths.length + ' paths. ' + paths.reduce((n, p) => n + p.count, 0) + ' lessons.'
choices(
  '#groups',
  Object.keys(curriculum),
  (name) => name,
  (name, i) => {
    const list = $('#syllabus')
    list.replaceChildren()
    const heading = document.createElement('h3')
    heading.className = 'sr'
    heading.textContent = name + ' paths'
    list.append(heading)
    curriculum[name].forEach(({ title, count, samples }, i) => {
      const details = document.createElement('details')
      details.name = 'paths'
      details.open = i === 0
      const summary = document.createElement('summary')
      summary.textContent = title
      const small = document.createElement('small')
      small.textContent = count + ' lessons'
      summary.append(small)
      details.append(summary)
      const titles = document.createElement('ul')
      for (const text of samples) {
        const li = document.createElement('li')
        li.textContent = text
        titles.append(li)
      }
      details.append(titles)
      list.append(details)
    })
    reveal(list)
  },
)
