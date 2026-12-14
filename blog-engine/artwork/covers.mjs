// The lines, palette, layout and marks are art-directed separately for each article.
// Coordinates are centers on a 1200 × 630 canvas. Text and logos are never generated.
export const covers = {
  'skilario-legit-review': ['night', ['Is Skilario', 'legit?'], 'lens', 'Skilario'],
  'befreed-alternatives-2027': ['cream', ['BeFreed', 'alternatives', '2027'], 'switch', 'BeFreed', 'Blinkist', 'Headway'],
  'microlearning-apps-2027': ['violet', ['Best', 'microlearning', 'apps 2027'], 'trio', 'Duolingo', 'Brilliant', 'Blinkist'],
  'ai-tools-by-task': ['ice', ['Which AI', 'tool fits', 'your task?'], 'five', 'ChatGPT', 'Claude', 'Google Gemini', 'Perplexity', 'Microsoft Copilot'],
  'jobescape-costs-refunds': ['peach', ['Jobescape', 'costs and', 'refunds'], 'lens', 'Jobescape'],
  'learn-ai-for-free': ['mint', ['Learn AI', 'for free'], 'trio', 'Iro', 'Khan Academy', 'YouTube'],
  'finestro-cancellation-refunds': ['night', ['Cancel', 'Finestro', '& request a refund'], 'cut', 'Finestro'],
  'student-ai-discounts': ['cream', ['AI student', 'discounts', 'explained'], 'four', 'Google Gemini', 'GitHub Copilot', 'ChatGPT', 'Claude'],
  'duolingo-for-ai-iro': ['ice', ['Duolingo', 'for AI'], 'pair', 'Duolingo', 'Iro'],
  'ai-learning-apps-2027': ['night', ['Best AI', 'learning apps', '2027'], 'trio', 'Iro', 'Brilliant', 'DataCamp'],
  'nibble-alternatives-2027': ['lilac', ['Nibble', 'alternatives', '2027'], 'switch', 'Nibble', 'Khan Academy', 'Brilliant'],
  'blinkist-alternatives-2027': ['mint', ['Blinkist', 'alternatives', '2027'], 'switch', 'Blinkist', 'YouTube', 'Headway'],
  'coursiv-alternatives-2027': ['cream', ['Coursiv', 'alternatives', '2027'], 'switch', 'Coursiv', 'Iro', 'Brilliant'],
  'coursiv-cancellation-refund-rule': ['lilac', ['Cancel', 'Coursiv', '14-day refund rule'], 'cut', 'Coursiv'],
  'iro-coursiv-practice-comparison': ['violet', ['Iro vs', 'Coursiv'], 'pair', 'Iro', 'Coursiv'],
  'coursiv-learnova-course-comparison': ['mint', ['Coursiv vs', 'Learnova'], 'pair', 'Coursiv', 'Learnova'],
  'coursiv-finestro-learnova-compared': ['ice', ['Coursiv', 'vs Finestro', 'vs Learnova'], 'trio', 'Coursiv', 'Finestro', 'Learnova'],
  'coursiv-alternatives-2027-de': ['cream', ['Alternativen', 'zu Coursiv', '2027'], 'switch', 'Coursiv', 'Iro', 'Brilliant'],
  'coursiv-alternatives-2027-es': ['cream', ['Alternativas', 'a Coursiv', '2027'], 'switch', 'Coursiv', 'Iro', 'Brilliant'],
  'coursiv-alternatives-2027-it': ['cream', ['Alternative', 'a Coursiv', '2027'], 'switch', 'Coursiv', 'Iro', 'Brilliant'],
  'befreed-shutdown-export-2027': ['night', ['BeFreed', 'shutdown 2027', 'Save your data'], 'export', 'BeFreed'],
  'personal-ai-agent-comparison': ['ice', ['Personal', 'AI agents', 'compared'], 'five', 'Muse Meta', 'Grok Bot', 'Claude Duet', 'Instinct', 'ChatGPT'],
  'nexera-legit-review': ['lilac', ['Is Nexera', 'legit?'], 'lens', 'Nexera'],
  'brilliant-alternatives-2027': ['mint', ['Brilliant', 'alternatives', '2027'], 'switch', 'Brilliant', 'Khan Academy', 'Codecademy'],
  'duolingo-style-ai-apps-2027': ['violet', ['Duolingo-style', 'AI apps', '2027'], 'trio', 'Duolingo', 'Iro', 'Synapse Learn AI'],
  'iphone-ai-apps-2027': ['night', ['Best AI apps', 'for iPhone', '2027'], 'five', 'Claude', 'Perplexity', 'Google Gemini', 'Adobe Firefly', 'ChatGPT'],
  'ai-writing-models-compared': ['cream', ['Best AI', 'model for', 'writing'], 'pair', 'Claude', 'ChatGPT'],
  'finestro-legit-review': ['peach', ['Is Finestro', 'legit?'], 'lens', 'Finestro'],
  'cosmo-codesignal-review': ['ice', ['Is Cosmo', 'worth it?'], 'lens', 'Cosmo CodeSignal'],
  'datacamp-no-code-alternatives': ['lilac', ['DataCamp', 'alternatives', 'No coding'], 'switch', 'DataCamp', 'Iro', 'Brilliant'],
  'chatgpt-beginners-guide': ['mint', ['How to use', 'ChatGPT'], 'chat', 'ChatGPT'],
  'fix-weak-ai-prompts': ['violet', ['5 fixes for', 'weak AI', 'prompts'], 'pencil'],
  'headway-book-summary-alternatives': ['cream', ['Best', 'Headway', 'alternatives'], 'switch', 'Headway', 'Blinkist', 'Khan Academy'],
  'claude-pro-worth-20-dollars': ['night', ['Is Claude', 'Pro worth', '$20?'], 'lens', 'Claude'],
  'prompt-engineering-courses-2027': ['ice', ['Best prompt', 'engineering', 'courses 2027'], 'trio', 'Google', 'Anthropic', 'Vanderbilt University'],
};

const layouts = {
  export: [[925, 232, 255, -7]],
  chat: [[896, 306, 292, -7]],
  pencil: [],
  lens: [[921, 267, 268, -9]],
  switch: [[858, 199, 231, -9], [833, 463, 177, -6], [1040, 435, 177, 9]],
  trio: [[923, 223, 260, 7], [831, 458, 184, -9], [1042, 438, 180, 8]],
  five: [[787, 166, 171, -9], [1030, 161, 171, 9], [785, 459, 171, -8], [1045, 455, 171, 9], [912, 311, 196, -4]],
  four: [[787, 217, 198, -9], [1020, 190, 198, 6], [817, 453, 198, -7], [1053, 420, 198, 8]],
  pair: [[798, 213, 267, -10], [1003, 410, 272, 9]],
  cut: [[913, 302, 286, 8]],
};
const motifs = {
  export: '<g stroke="var(--ink)" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M926 393v95m-57-54 57 56 57-56M792 480v61h267v-61"/></g>',
  chat: '<path d="M1068 358l100 36-51 26 37 54-33 22-36-54-34 45z" stroke="white" stroke-width="10" stroke-linejoin="round" fill="var(--ink)"/>',
  pencil: `<g transform="rotate(-9 934 310)" stroke="#1b1441" stroke-width="11" stroke-linejoin="round">
    <rect x="789" y="125" width="295" height="395" rx="30" fill="#1b1441"/>
    <rect x="777" y="107" width="295" height="395" rx="30" fill="white"/>
    <path d="M822 181h200m-200 61h119m-119 61h80" fill="none" stroke-width="24" stroke-linecap="round"/>
    <path d="M818 435q20-50 48-14t60-20" stroke="#7044eb" stroke-width="15" stroke-linecap="round" fill="none"/>
    <g transform="translate(966 410) rotate(41)"><path d="M-42-280h84v276L0 78-42-4Z" fill="#ffdc58"/>
    <path d="M-42-249v-39q0-24 24-24h36q24 0 24 24v39Z" fill="#ff9780"/>
    <path d="M-42-249h84v34h-84Z" fill="white"/><path d="M-42-4h84L0 78Z" fill="#ffebcf"/><path d="M-14 52h28L0 78Z"/></g>
    </g>`,

  lens: '<path d="M1061 414l140 155" stroke="var(--ink)" stroke-width="78" stroke-linecap="round"/><circle cx="921" cy="267" r="206" fill="var(--disc)" stroke="var(--ink)" stroke-width="23"/>',
  switch: '<path d="M1032 148q106 55 44 167l-18-70m18 70 63-31" stroke="var(--ink)" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  cut: '<path d="M630 498L1200 148" stroke="var(--paper)" stroke-width="12" stroke-dasharray="23 17"/><path d="M1060 449l77 77m0-77-77 77" stroke="var(--ink)" stroke-width="24" stroke-linecap="round"/>',
};

export function coverHtml([theme, lines, layout, ...marks], icon) {
  const tiles = layouts[layout].map(([x, y, size, tilt], i) =>
    `<img class="tile" src="${icon(marks[i])}" style="left:${x}px;top:${y}px;width:${size}px;transform:translate(-50%,-50%) rotate(${tilt}deg)">`).join('');
  return `<div class="cover ${theme} ${layout}">
    <div class="rings"><div class="halo"></div></div>
    <svg width="1200" height="630">${motifs[layout] || ''}</svg>
    <div class="signature"><img src="${icon('Iro')}">Iro</div>
    <div class="title">${lines.map(line => `<div>${line}</div>`).join('')}</div>
    ${tiles}
  </div>`;
}
