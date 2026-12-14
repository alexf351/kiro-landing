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
};

const layouts = {
  lens: [[921, 267, 268, -9]],
  switch: [[858, 199, 231, -9], [833, 463, 177, -6], [1040, 435, 177, 9]],
  trio: [[923, 223, 260, 7], [831, 458, 184, -9], [1042, 438, 180, 8]],
  five: [[787, 166, 171, -9], [1030, 161, 171, 9], [785, 459, 171, -8], [1045, 455, 171, 9], [912, 311, 196, -4]],
  four: [[787, 217, 198, -9], [1020, 190, 198, 6], [817, 453, 198, -7], [1053, 420, 198, 8]],
  pair: [[798, 213, 267, -10], [1003, 410, 272, 9]],
  cut: [[913, 302, 286, 8]],
};
const motifs = {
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
