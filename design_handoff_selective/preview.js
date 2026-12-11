// Review treatments mount before the original homepage's attribution handlers.
;(() => {
  const tests = new Set(document.currentScript.dataset.tests.split(' '))
  const $ = (s, root = document) => root.querySelector(s)
  const list = (s, root = document) => [...root.querySelectorAll(s)]
  const reduce = matchMedia('(prefers-reduced-motion:reduce)')
  function report(group, action) {
    window.posthog?.capture('homepage_sample', { group, action })
  }
  const recordings = {
    prompt: [
      'prompt-lab-compare-light',
      'Prompt Lab',
      'See how adding a reader, the goal and a time limit improves an email request. Sample scores.',
      11,
      'prompt-lab-compare-light.jpg',
    ],
    image: [
      'image-lab-light',
      'Image Lab',
      'A prompt specifying the subject, desert setting and golden-hour light becomes a picture of a vintage camera.',
      13,
      'result.webp',
    ],
    library: [
      'prompt-library-light',
      'Prompt Library',
      'Browse the collection and find a reusable prompt to adapt to your project.',
      8,
      'library.webp',
    ],
    duel: [
      'duel-rounds-dark',
      'Duel Arena',
      'A learner picks between two prompts against the clock. Opponent and scores are simulated.',
      7,
      'duel-rounds-dark.jpg',
    ],
    diagram: [
      'ask-iro-visual-light',
      'Ask Iro',
      'An AI agent looks at a task, plans an action, uses a tool and checks the result. Iro draws the loop.',
      10,
      'coach.webp',
    ],
    quiz: [
      'ask-iro-quiz-dark',
      'Ask Iro',
      'A learner asks about AI memory. Iro asks questions about context windows and explains the answers.',
      19,
      'ask-iro-quiz-dark.jpg',
    ],
    advice: [
      null,
      'Ask Iro',
      'Iro suggests what to practice next based on a learner’s progress. Sample account.',
      0,
      'assets/screens/ask-iro.webp',
    ],
    goal: [
      null,
      'Create Studio',
      'The learner starts with a goal for their small business. Import & Learn also accepts saved material.',
      0,
      'assets/screens/create-path.webp',
    ],
    plan: [
      'create-path-full-light',
      'Create Studio',
      'A beginner in surfing reviews the proposed level, length and focus before building their path.',
      26,
      'goal.webp',
    ],
    build: [
      'create-path-full-light',
      'Create Studio',
      'A learner chooses surfing, answers questions about experience and gets a short custom path. Recorded example.',
      26,
      'path.webp',
    ],
  }
  const dialog = document.createElement('dialog')
  dialog.className = 'sample-dialog'
  dialog.setAttribute('aria-labelledby', 'sample-title')
  dialog.innerHTML =
    '<header><h2 id="sample-title"></h2><button type="button" aria-label="Close demo">×</button></header><div class="sample-media"></div><p id="sample-desc"></p>'
  const frame = $('.sample-media', dialog)
  if (tests.has('academy') || tests.has('tour')) document.body.append(dialog)
  function dismiss() {
    dialog.close()
  }
  $('button', dialog).onclick = dismiss
  dialog.onclick = (e) => {
    if (e.target === dialog) dismiss()
  }
  dialog.onclose = () => {
    if (dialog.open) return
    const video = $('video', frame)
    if (video) {
      video.pause()
      video.removeAttribute('src')
      video.load()
    }
    frame.replaceChildren()
  }
  function show(id) {
    const [clip, title, desc, , src] = recordings[id]
    $('#sample-title').textContent = title
    $('#sample-desc').textContent = desc
    const el = document.createElement(clip ? 'video' : 'img')
    el.setAttribute('aria-describedby', 'sample-desc')
    if (clip) {
      el.controls = true
      el.muted = true
      el.playsInline = true
      el.setAttribute('aria-label', title + ' silent recording')
      el.src = 'media/' + clip + '.mp4'
      el.onerror = () => {
        if (dialog.open && frame.contains(el)) $('#sample-desc').textContent = 'Video unavailable. ' + desc
      }
    } else {
      el.src = src
      el.alt = desc
    }
    frame.replaceChildren(el)
    dialog.showModal()
    $('button', dialog).focus({ preventScroll: true })
    if (clip) el.play().catch(() => {})
    report('media', id)
  }
  function sampleButton(id, label) {
    const [, , , duration, img] = recordings[id]
    return (
      '<button type="button" class="demo-reel" data-watch="' +
      id +
      '"><img loading="lazy" alt="" width="148" height="264" src="media/' +
      img +
      '"><span class="reel-play" aria-hidden="true"></span><span class="reel-text"><strong>' +
      label +
      '</strong><small>Watch demo · ' +
      duration +
      's</small></span></button>'
    )
  }
  if (tests.has('academy')) {
    // Keep the same three real buildings. Image Lab is a second demo, not a new map pin.
    const lab = $('#place-lab')
    $('.place-demo', lab).outerHTML =
      '<div class="sample-reels">' +
      sampleButton('prompt', 'Prompt Lab') +
      sampleButton('image', 'Image Lab') +
      '</div>'
    $('h3', lab).textContent = 'See what a better prompt changes.'
    $('.place-body > p:not(.place-kicker)', lab).textContent =
      'Compare two ways to ask for an email, or see how a few words set the lighting in a photo.'
    $('.place-kicker', lab).firstChild.textContent = 'Training labs '
    for (const [place, id, caption] of [
      ['library', 'library', 'Find a project brief'],
      ['arena', 'duel', 'Play a round against Iro Bot'],
    ]) {
      const page = $('#place-' + place)
      $('.place-body', page).insertAdjacentHTML(
        'beforeend',
        '<div class="sample-reels single">' + sampleButton(id, caption) + '</div>',
      )
    }
    $('.acad-tab[data-place="lab"]').textContent = 'Prompt + Image'
    $('.acad-tabs').classList.add('demo-buildings')
  }
  if (tests.has('lesson')) {
    const box = document.createElement('details')
    box.className = 'field-test'
    box.id = 'sample-lesson'
    box.innerHTML = `<summary>
   <img loading="lazy" width="90" height="90" src="assets/iro/bronze-wave.webp" alt="">
   <span><small>Mini-lesson · 2 questions</small><strong>Can you spot the AI’s mistake?</strong></span>
   <span class="open-quest">Try it here</span></summary>
   <div class="field-work">
    <div class="case-file"><b>Your meeting notes</b><p>“Mina will send the revised proposal on Friday. We haven’t set a time yet.”</p>
    <b>AI’s draft</b><p>Mina will send the revised proposal on Friday <mark>at 9 a.m.</mark></p></div>
    <div class="field-round"><div class="quest-meter"><span></span><progress max="2" aria-label="Question number"></progress></div>
    <h3 tabindex="-1"></h3><div class="field-answers"></div><p class="field-hint" role="status"></p>
    <button class="btn btn-primary" type="button" id="field-next">Continue</button>
    <div class="field-finish" hidden>
     <a class="btn btn-primary" href="https://apps.apple.com/app/id6759628066" data-cta="mini-lesson">Get Iro for iPhone</a>
     <a href="https://app.tryiro.com" data-cta="mini-lesson">Open web app</a>
     <small>This sample doesn’t award XP. App lessons may require Pro or an eligible trial.</small>
     <button type="button" class="field-restart">Try again</button>
    </div></div></div>`
    $('#how .wrap').append(box)
    const heading = $('h3', box),
      answers = $('.field-answers', box),
      hint = $('.field-hint', box),
      next = $('#field-next', box)
    const rounds = [
      [
        'Which detail did AI invent?',
        2,
        ['Mina', 'The notes do name Mina. Check the deadline.'],
        ['On Friday', 'Friday is in the original notes. Did the draft add anything more specific?'],
        [
          'At 9 a.m.',
          'Exactly. Friday is confirmed, but the time is still open. A precise answer can still be a guess.',
        ],
      ],
      [
        'Which instruction would prevent that guess?',
        1,
        [
          'Make the update sound confident.',
          'Confidence changes the tone. It tells you nothing about the facts.',
        ],
        [
          'Use only my notes. Flag anything unconfirmed.',
          'Yes. Give AI a source and a rule for missing facts. Always check the result against the original.',
        ],
        [
          'Pick a typical morning meeting time.',
          'A likely time is still a guess. How could you make the gap visible?',
        ],
      ],
    ]
    function render(i, focus) {
      const round = rounds[i]
      $('.quest-meter span', box).textContent = round ? 'Question ' + (i + 1) + ' of 2' : 'Complete'
      $('progress', box).value = Math.min(i + 1, 2)
      heading.textContent = round ? round[0] : 'Now the draft matches the notes.'
      answers.replaceChildren()
      next.hidden = !round
      next.disabled = true
      next.textContent = i ? 'Check the revision' : 'Continue'
      $('.field-finish', box).hidden = !!round
      box.classList.toggle('solved', i > 0)
      hint.textContent = round
        ? 'Choose an answer to see why.'
        : 'Try this with your next draft. Ask AI to flag gaps, then check the names, dates and numbers yourself.'
      if (round)
        round.slice(2).forEach(([label, feedback], n) => {
          const option = document.createElement('button')
          option.type = 'button'
          option.textContent = label
          option.setAttribute('aria-pressed', 'false')
          option.onclick = () => {
            for (const b of answers.children) b.setAttribute('aria-pressed', b === option)
            const correct = n === round[1]
            option.dataset.right = correct
            hint.textContent = feedback
            next.disabled = !correct
          }
          answers.append(option)
        })
      else {
        answers.innerHTML =
          '<p>Mina will send the revised proposal on Friday. <strong>Time to be confirmed.</strong></p>'
        report('lesson', 'complete')
      }
      next.onclick = () => render(i + 1, true)
      if (focus) heading.focus()
    }
    $('button.field-restart', box).onclick = () => render(0, true)
    render(0, false)
    box.ontoggle = () => {
      $('.open-quest', box).textContent = box.open ? 'Close' : 'Try it here'
      if (box.open) {
        report('lesson', 'open')
        if (box.getBoundingClientRect().bottom > innerHeight)
          box.scrollIntoView({ block: 'start', behavior: reduce.matches ? 'instant' : 'smooth' })
      }
    }
  }
  if (tests.has('tour')) {
    const root = $('#showcase')
    const stack = $('.ia', root),
      dots = $('#iaDots')
    const modes = document.createElement('div')
    modes.className = 'visit-modes'
    modes.setAttribute('role', 'group')
    modes.setAttribute('aria-label', 'Choose an app tour')
    modes.innerHTML =
      '<button type="button" data-visit="day">Daily tour</button><button type="button" data-visit="coach">Ask Iro</button><button type="button" data-visit="create">Create Studio</button>'
    const stage = document.createElement('div')
    stage.className = 'visit-stage'
    stage.hidden = true
    stack.before(modes, stage)
    $('.sec-sub', root).textContent =
      'Follow a lesson, ask your coach a question or turn a goal into a personal path.'
    const examples = {
      coach: {
        label: 'Ask Iro',
        heading: 'Get a second explanation.',
        body: 'Ask for a diagram, test what you remember or get a suggestion based on your progress.',
        items: [
          ['diagram', 'How does an AI agent work?', 'Watch the explanation'],
          ['quiz', 'Quiz me on AI memory.', 'Watch the quiz'],
          ['advice', 'What should I practice next?', 'Read the coaching example'],
        ],
      },
      create: {
        label: 'Create Studio',
        heading: 'What do you want to learn?',
        body: 'Enter your goal or bring a saved post. See a business prompt, then follow a beginner’s surfing plan from outline to lessons.',
        items: [
          ['goal', 'Start with a business goal', 'See the goal up close'],
          ['plan', 'Check the plan for a beginner', 'Watch the full build'],
          ['build', 'See the finished path', 'Watch the full build'],
          ['import', 'Turn a post into a path', 'See Import & Learn'],
        ],
      },
    }
    function display(mode) {
      const entry = examples[mode]
      for (const b of modes.children) b.setAttribute('aria-pressed', b.dataset.visit === mode)
      stack.hidden = dots.hidden = !!entry
      stage.hidden = !entry
      if (!entry) return
      stage.innerHTML = `<div class="visit-copy">
     <p class="ia-n">${entry.label}${mode === 'create' ? '<span class="ia-pro">Pro</span>' : ''}</p>
     <h3 class="ia-h">${entry.heading}</h3><p class="ia-d">${entry.body}</p>
     <div class="visit-picks" role="group" aria-label="${entry.label} examples"></div>
    </div><div class="visit-view">
     <button class="visit-screen" type="button"><i class="visit-shot"><img alt=""></i><span></span></button>
     <p class="visit-context" role="status"></p>
    </div>`
      const screen = $('.visit-screen', stage),
        picks = $('.visit-picks', stage)
      for (const [key, label, action] of entry.items) {
        const choice = document.createElement('button')
        choice.textContent = label
        choice.type = 'button'
        picks.append(choice)
        const select = () => {
          for (const b of picks.children) b.setAttribute('aria-pressed', choice === b)
          const id = key === 'import' ? 'goal' : key
          const [clip, , desc, , img] = recordings[id]
          const photo = $('img', screen)
          photo.src = clip ? 'media/' + img : img
          photo.alt = desc
          screen.classList.toggle('import-example', key === 'import')
          screen.dataset.watch = id
          screen.setAttribute('aria-label', action)
          $('span', screen).textContent = action
          screen.classList.toggle('recorded', !!clip)
          $('.visit-context', stage).textContent =
            key === 'import'
              ? 'Post to Path · Choose Import & Learn to start.'
              : key === 'build'
                ? 'Sample result · Three lessons on catching your first wave.'
                : desc
          if (key === 'import') {
            $('.post-steps', stage)?.remove()
            const flow = document.createElement('ol')
            flow.className = 'post-steps'
            flow.setAttribute('aria-label', 'Post to Path example workflow')
            for (const step of [
              'Paste a YouTube or TikTok link, or upload a screenshot.',
              'Check the suggested topic, such as preparing a project brief.',
              'Use that topic to build your own lessons.',
            ]) {
              const li = document.createElement('li')
              li.textContent = step
              flow.append(li)
            }
            $('.visit-context', stage).after(flow)
          } else $('.post-steps', stage)?.remove()
        }
        choice.setAttribute('aria-pressed', 'false')
        if (picks.children.length === 1) select()
        choice.onclick = () => {
          select()
          report('tour', key)
        }
      }
    }
    function fromLink() {
      const section = location.hash
      display(section === '#ask-iro' ? 'coach' : section === '#custom-paths' ? 'create' : 'day')
      if (section === '#certs') $('.ia-tab:last-child', dots).click()
    }
    for (const b of modes.children)
      b.onclick = () => {
        display(b.dataset.visit)
        report('tour', b.dataset.visit)
      }
    fromLink()
    window.addEventListener('hashchange', () => {
      if (['#ask-iro', '#custom-paths', '#certs', '#showcase'].includes(location.hash)) fromLink()
    })
  }
  document.addEventListener('click', (e) => {
    const control = e.target.closest('[data-watch]')
    if (control) show(control.dataset.watch)
  })
})()
