import { illustrations } from './illustrations.mjs';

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
  'chatgpt-memory-to-claude': ['mint', ['Move ChatGPT', 'memory to', 'Claude'], 'pair', 'ChatGPT', 'Claude'],
  'seven-ai-skills-2027': ['violet', ['7 AI skills', 'for 2027'], 'pencil'],
  'gemini-notebook-study-guide': ['ice', ['Study with', 'Gemini', 'Notebook'], 'chat', 'Gemini Notebook'],
  'finestro-cancel-refund-it': ['night', ['Disdire', 'Finestro', 'e chiedere il rimborso'], 'cut', 'Finestro'],
  'duolingo-style-ai-apps-es': ['violet', ['Apps de IA', 'tipo', 'Duolingo'], 'trio', 'Duolingo', 'Iro', 'Synapse Learn AI'],
  'best-ai-apps-by-task': ['night', ['Best AI apps', 'for each', 'task'], 'five', 'Claude', 'Perplexity', 'Google Gemini', 'Microsoft Copilot', 'ChatGPT'],
  'best-ai-models-for-coding': ['cream', ['Best AI', 'models for', 'coding'], 'four', 'Claude', 'ChatGPT', 'Grok', 'Kimi'],
  'grok-ai-explained': ['lilac', ['What is', 'Grok?'], 'lens', 'Grok'],
  'learn-ai-daily': ['night', ['Learn AI.', '5 minutes', 'a day.'], 'lesson', 'screens/prompt-builder.webp'],
  'learn-ai-daily-es': ['night', ['Aprende IA.', '5 minutos', 'al día.'], 'lesson', 'screens/es/prompt-builder.webp'],
  'og-card': ['violet', ['Learn AI', 'like a game'], 'portrait', 'bronze-wave'],
  'practical-ai-guides': ['mint', ['Practical', 'AI guides'], 'portrait', 'gold-proud'],
  'ai-rank-quiz': ['night', ['What’s', 'your AI', 'rank?'], 'portrait', 'diamond-rest'],
  'claude-academy-vs-openai-academy-guide': ["violet", ["Claude vs", "OpenAI", "vs Google"], "trio", "Claude", "OpenAI", "Google"],
  'how-to-make-ai-sound-human-guide': ["mint", ["Make AI", "writing", "sound human"], "pencil"],
  'why-is-claude-lazy-guide': ["night", ["Fix short", "Claude", "answers"], "chat", "Claude"],
  'enki-alternatives-guide': ["lilac", ["Best Enki", "alternatives"], "switch", "Enki", "Iro", "DataCamp"],
  'enki-review-guide': ["cream", ["Is Enki", "worth it?"], "lens", "Enki"],
  'iro-ai-vs-enki-guide': ["ice", ["Iro vs", "Enki"], "pair", "Iro", "Enki"],
  'iro-ai-vs-uxcel-guide': ["peach", ["Iro vs", "Uxcel"], "pair", "Iro", "Uxcel"],
  'uxcel-alternatives-guide': ["night", ["Best Uxcel", "alternatives"], "switch", "Uxcel", "Iro", "Coursera"],
  'uxcel-review-guide': ["mint", ["What does", "Uxcel", "teach?"], "lens", "Uxcel"],
  'app-that-teaches-ai-as-podcasts-guide': ["violet", ["Learn AI", "with", "podcasts"], "audio"],
  'how-to-teach-your-parents-chatgpt-guide': ["cream", ["Teach your", "parents", "ChatGPT"], "chat", "ChatGPT"],
  'turn-youtube-video-or-pdf-into-a-course-guide': ["ice", ["Turn YouTube", "videos into", "courses"], "pair", "YouTube", "Iro"],
  'cancel-jobescape-guide': ["night", ["Cancel", "Jobescape", "& request a refund"], "cut", "Jobescape"],
  'cancel-nexera-guide': ["lilac", ["Cancel", "Nexera", "& request a refund"], "cut", "Nexera"],
  'cosmo-alternatives-guide': ["peach", ["7 Cosmo", "alternatives", "to try"], "switch", "Cosmo CodeSignal", "Iro", "Brilliant"],
  'iro-ai-vs-cosmo-guide': ["violet", ["Iro vs", "Cosmo"], "pair", "Iro", "Cosmo CodeSignal"],
  'iro-ai-vs-datacamp-guide': ["cream", ["Iro vs", "DataCamp"], "pair", "Iro", "DataCamp"],
  'iro-ai-vs-finestro-guide': ["ice", ["Iro vs", "Finestro"], "pair", "Iro", "Finestro"],
  'iro-ai-vs-jobescape-guide': ["night", ["Iro vs", "Jobescape"], "pair", "Iro", "Jobescape"],
  'jobescape-alternatives-guide': ["mint", ["Best", "Jobescape", "alternatives"], "switch", "Jobescape", "Iro", "Coursera"],
  'nexera-alternatives-guide': ["lilac", ["Best Nexera", "alternatives"], "switch", "Nexera", "Iro", "Brilliant"],
  'ai-at-work-guide': ["ice", ["AI for", "work and", "school"], "case"],
  'ai-comparisons-guide': ["violet", ["Which AI", "should", "you use?"], "five", "Claude", "Perplexity", "Google Gemini", "Microsoft Copilot", "ChatGPT"],
  'ai-learning-apps-guide': ["cream", ["AI learning", "apps", "reviewed"], "portrait", "gold-proud"],
  'finestro-cancel-refund-es': ["night", ["Cancelar", "Finestro", "y pedir un reembolso"], "cut", "Finestro"],
  'duolingo-style-ai-apps-it': ["violet", ["App di IA", "come", "Duolingo"], "trio", "Duolingo", "Iro", "Synapse Learn AI"],
  'ai-literacy-classroom-kit-guide': ["violet", ["AI literacy", "classroom", "kit"], "pencil"],
  'iro-ai-vs-sololearn-guide': ["mint", ["Iro vs", "Sololearn"], "pair", "Iro", "Sololearn"],
  'which-ai-should-i-use-guide': ["night", ["Find your", "AI tool"], "five", "Claude", "Perplexity", "Google Gemini", "Microsoft Copilot", "ChatGPT"],
  'air-canada-chatbot-case-guide': ["ice", ["Air Canada’s", "chatbot", "mistake"], "lens", "Air Canada"],
  'how-to-analyze-customer-feedback-with-ai-guide': ["cream", ["Analyze", "feedback", "with AI"], "dialog"],
  'how-to-make-a-mood-board-with-ai-guide': ["violet", ["Make an AI", "mood board"], "photo"],
  'ai-cold-email-that-doesnt-sound-like-ai-guide': ["mint", ["Write better", "cold emails", "with AI"], "mail"],
  'ai-fake-case-citations-guide': ["peach", ["Spot fake", "AI legal", "citations"], "scale"],
  'ai-for-performance-reviews-guide': ["ice", ["AI for", "performance", "reviews"], "pencil"],
  'claude-duet-guide': ["night", ["Claude", "Duet", "explained"], "chat", "Claude Duet"],
  'client-data-in-chatgpt-guide': ["lilac", ["Client data", "in ChatGPT?"], "lens", "ChatGPT"],
  'gamma-vs-canva-vs-chatgpt-slides-guide': ["cream", ["Gamma vs", "Canva vs", "ChatGPT"], "trio", "Gamma", "Canva", "ChatGPT"],
  'gemini-4-argon-guide': ["ice", ["Gemini 4", "Argon", "explained"], "chat", "Google Gemini"],
  'gpt-6-pro-parallel-agents-guide': ["violet", ["GPT-6 Pro", "parallel", "agents"], "lens", "ChatGPT"],
  'how-to-check-ai-generated-sql-guide': ["mint", ["Verify", "AI-generated", "SQL"], "code"],
  'notion-ai-vs-chatgpt-guide': ["peach", ["Notion AI", "vs ChatGPT"], "pair", "Notion", "ChatGPT"],
  'cancel-skilario-guide': ["night", ["Cancel", "Skilario", "& request a refund"], "cut", "Skilario"],
  'skilario-alternatives-guide': ["ice", ["Best Skilario", "alternatives"], "switch", "Skilario", "Iro", "DataCamp"],
  'learn-ai-daily-it': ["night", ["Impara l’IA.", "5 minuti", "al giorno."], "lesson", "screens/it/prompt-builder.webp"],
  'teach-ai-literacy-high-school-guide': ["cream", ["Teach AI", "in high", "school"], "books"],
  'editorial-policy-guide': ["lilac", ["How Iro", "fact-checks", "articles"], "pencil"],
  'for-educators-guide': ["violet", ["Iro for", "schools"], "portrait", "bronze-wave"],
  'best-learning-apps-guide': ["night", ["Best apps", "for learning"], "five", "Duolingo", "Brilliant", "Blinkist", "Coursera", "Iro"],
  'deepseek-v4-guide': ["ice", ["DeepSeek", "V4", "explained"], "lens", "DeepSeek"],
  'gemini-3-7-flash-guide': ["violet", ["Gemini 3.7", "Flash: what", "changed?"], "chat", "Google Gemini"],
  'grok-imagine-image-2-guide': ["cream", ["Grok Imagine", "Image 2.0"], "lens", "Grok"],
  'how-to-use-microsoft-copilot-guide': ["ice", ["How to use", "Microsoft", "Copilot"], "chat", "Microsoft Copilot"],
  'ai-info-guide': ["lilac", ["Iro for AI", "assistants"], "portrait", "bronze-wave"],
  'chunks-alternatives-guide': ["peach", ["Best Chunks", "alternatives"], "switch", "Chunks", "Iro", "Brilliant"],
  'imprint-alternatives-guide': ["mint", ["Best Imprint", "alternatives"], "switch", "Imprint", "Brilliant", "Iro"],
  'kinnu-alternatives-guide': ["night", ["Best Kinnu", "alternatives"], "switch", "Kinnu", "Iro", "Brilliant"],
  'morso-alternatives-guide': ["ice", ["Best Morso", "alternatives"], "switch", "Morso", "NerdSip", "Iro"],
  'nerdsip-alternatives-guide': ["lilac", ["Best NerdSip", "alternatives"], "switch", "NerdSip", "Iro", "Kinnu"],
  'iro-ai-vs-wondering-guide': ["cream", ["Iro vs", "Wondering"], "pair", "Iro", "Wondering"],
  'wondering-alternatives-guide': ["violet", ["Best", "Wondering", "alternatives"], "switch", "Wondering", "Iro", "Duolingo"],
  'grok-bot-guide': ["mint", ["What can", "Grok Bot", "do?"], "lens", "Grok Bot"],
  'what-is-elevenlabs-guide': ["ice", ["What is", "ElevenLabs?"], "chat", "ElevenLabs"],
  'what-is-microsoft-copilot-guide': ["cream", ["What is", "Microsoft", "Copilot?"], "lens", "Microsoft Copilot"],
  'what-is-suno-guide': ["peach", ["What is", "Suno?"], "chat", "Suno"],
  'ai-subscription-traps-guide': ["night", ["Avoid AI", "subscription", "traps"], "lock"],
  'are-ai-certifications-worth-it-guide': ["mint", ["Are AI", "certificates", "worth it?"], "diploma"],
  'is-chatgpt-plus-worth-it-guide': ["lilac", ["Is ChatGPT", "Plus worth it?"], "lens", "ChatGPT"],
  'learn-cursor-guide': ["night", ["Learn to", "code with", "Cursor"], "chat", "Cursor"],
  'learn-elevenlabs-guide': ["violet", ["Natural voices", "with", "ElevenLabs"], "lens", "ElevenLabs"],
  'learn-gamma-guide': ["mint", ["Make slides", "with Gamma"], "chat", "Gamma"],
  'learn-notebooklm-guide': ["ice", ["Study with", "NotebookLM"], "lens", "Gemini Notebook"],
  'what-is-mcp-guide': ["cream", ["What is", "MCP?"], "chat", "MCP"],
  'best-ai-video-generators-guide': ["night", ["Best AI", "video", "generators"], "trio", "Veo", "Kling AI", "Runway"],
  'kimi-k3-guide': ["peach", ["Who can run", "Kimi K3?"], "lens", "Kimi"],
  'claude-opus-5-guide': ["mint", ["Claude Opus 5", "explained"], "chat", "Claude"],
  'gpt-5-6-guide': ["violet", ["GPT-5.6", "tiers", "compared"], "lens", "ChatGPT"],
  'grok-4-5-guide': ["ice", ["Grok 4.5", "for coding"], "chat", "Grok"],
  'meta-muse-spark-guide': ["night", ["Meta Muse", "Spark", "explained"], "lens", "Muse Meta"],
  'new-ai-models-guide': ["lilac", ["New AI", "models", "compared"], "five", "Claude", "Grok", "Google Gemini", "Kimi", "ChatGPT"],
  'ai-for-accountants-guide': ["mint", ["AI for", "accountants"], "calculator"],
  'ai-for-consultants-guide': ["ice", ["AI for", "consultants"], "case"],
  'ai-for-customer-support-guide': ["peach", ["AI for", "customer", "support"], "dialog"],
  'ai-for-data-analysts-guide': ["night", ["AI for", "data analysts"], "code"],
  'ai-for-designers-guide': ["lilac", ["AI for", "designers"], "photo"],
  'ai-for-developers-guide': ["cream", ["Debug code", "with AI"], "code"],
  'ai-for-excel-guide': ["mint", ["Excel formulas", "with AI"], "chat", "Microsoft Excel"],
  'ai-for-founders-guide': ["violet", ["AI for", "founders"], "case"],
  'ai-for-hr-guide': ["ice", ["AI for", "HR teams"], "pencil"],
  'ai-for-lawyers-guide': ["peach", ["AI for", "lawyers"], "scale"],
  'ai-for-meetings-guide': ["night", ["AI for", "meeting", "notes"], "audio"],
  'ai-for-presentations-guide': ["violet", ["Build better", "slides", "with AI"], "slides"],
  'ai-for-product-managers-guide': ["cream", ["Turn feedback", "into a PRD"], "dialog"],
  'ai-for-recruiters-guide': ["lilac", ["Recruiting", "with AI"], "mail"],
  'ai-for-research-guide': ["mint", ["Research", "with AI"], "search"],
  'ai-for-sales-guide': ["ice", ["Write sales", "emails", "with AI"], "mail"],
  'ai-for-writers-guide': ["peach", ["Beat writer’s", "block", "with AI"], "pencil"],
  'ai-productivity-guide': ["night", ["Save time", "with AI"], "clock"],
  'ai-app-vs-ai-bootcamp-guide': ["cream", ["AI app or", "bootcamp?"], "books"],
  'does-duolingo-teach-ai-guide': ["violet", ["Does", "Duolingo", "teach AI?"], "lens", "Duolingo"],
  'how-to-choose-an-ai-learning-app-guide': ["ice", ["Choose an", "AI learning", "app"], "portrait", "gold-proud"],
  'how-to-use-ai-to-summarize-a-document-guide': ["lilac", ["Summarize", "documents", "with AI"], "books"],
  'how-to-use-ai-to-write-a-cover-letter-guide': ["night", ["Write a", "cover letter", "with AI"], "mail"],
  'learn-canva-ai-guide': ["peach", ["Learn", "Canva AI"], "chat", "Canva"],
  'learn-copilot-guide': ["violet", ["Learn", "Microsoft", "Copilot"], "lens", "Microsoft Copilot"],
  'learn-midjourney-guide': ["ice", ["Learn", "Midjourney", "prompting"], "chat", "Midjourney"],
  'learn-notion-ai-guide': ["mint", ["Learn", "Notion AI"], "lens", "Notion"],
  'best-ai-coding-tools-guide': ["night", ["Best AI", "coding tools"], "trio", "Cursor", "GitHub Copilot", "Claude"],
  'how-to-use-deepseek-guide': ["ice", ["How to use", "DeepSeek"], "chat", "DeepSeek"],
  'how-to-use-grok-guide': ["cream", ["How to use", "Grok"], "chat", "Grok"],
  'is-prompt-engineering-dead-guide': ["peach", ["Is prompt", "engineering", "dead?"], "pencil"],
  'what-are-tokens-in-ai-guide': ["violet", ["What are", "AI tokens?"], "pieces"],
  'what-is-a-context-window-guide': ["mint", ["What is a", "context", "window?"], "books"],
  'average-ai-literacy-score-guide': ["night", ["AI literacy", "quiz", "results"], "portrait", "diamond-rest"],
  'is-learning-ai-worth-it-guide': ["ice", ["Is learning AI", "worth it?"], "portrait", "bronze-cheer"],
  'learn-ai-in-5-minutes-a-day-guide': ["lilac", ["Learn AI.", "5 minutes", "a day."], "clock"],
  'ai-for-real-estate-guide': ["peach", ["AI for", "real estate"], "house"],
  'chatgpt-vs-deepseek-guide': ["cream", ["ChatGPT", "vs DeepSeek"], "pair", "ChatGPT", "DeepSeek"],
  'how-to-use-ai-to-write-a-resume-guide': ["violet", ["Write your", "résumé", "with AI"], "pencil"],
  'what-is-deepseek-guide': ["mint", ["What is", "DeepSeek?"], "lens", "DeepSeek"],
  'ai-trends-guide': ["night", ["AI trends", "to watch"], "slides"],
  'best-ai-image-generators-guide': ["ice", ["Best AI", "image tools"], "trio", "Midjourney", "Adobe Firefly", "ChatGPT"],
  'gemini-vs-perplexity-guide': ["cream", ["Gemini vs", "Perplexity"], "pair", "Google Gemini", "Perplexity"],
  'how-to-use-perplexity-guide': ["violet", ["How to use", "Perplexity"], "chat", "Perplexity"],
  'learnova-alternatives-guide': ["lilac", ["Best Learnova", "alternatives"], "switch", "Learnova", "Iro", "DataCamp"],
  ...Object.fromEntries(Array.from({ length: 11 }, (_, score) => {
    const rank = score < 4 ? 'Bronze' : score < 6 ? 'Silver' : score < 8 ? 'Gold' : score < 10 ? 'Platinum' : 'Diamond';
    return [`ai-rank-score-${score}`, ['night', ['My AI rank', rank, `${score}/10`], 'score', rank.toLowerCase() + '-rest']];
  })),
};

const layouts = {
  audio: [], case: [],
  lesson: [], portrait: [], score: [],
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
  ...illustrations,
  audio: `<g transform="rotate(9 936 310)" stroke="#191338" stroke-linejoin="round" stroke-width="14">
    <path d="M748 352V285a188 188 0 0 1 376 0v67h-39v-67a149 149 0 1 0-298 0v67Z" fill="#ffdd63"/>
    <rect x="724" y="286" width="84" height="175" rx="40" fill="#fff"/>
    <rect x="1064" y="286" width="84" height="175" rx="40" fill="#fff"/>
    <circle cx="936" cy="398" r="102" fill="#52ebbd"/>
    <path d="M911 349v98l75-49Z" fill="#191338" stroke-width="9"/></g>`,
  case: `<g transform="rotate(-9 936 310)" stroke="#191338" stroke-linejoin="round" stroke-width="13">
    <rect x="855" y="117" width="159" height="119" rx="30" fill="#fff"/><rect x="889" y="151" width="92" height="70" rx="7" fill="var(--disc)"/>
    <rect x="733" y="197" width="408" height="299" rx="38" fill="#734ce7"/>
    <path d="M733 236q0-40 40-40h328q40 0 40 40v84q-200 80-408 0Z" fill="#ad93ff"/>
    <rect x="896" y="324" width="82" height="80" rx="13" fill="#ffdc59"/></g>`,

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
  const tiles = (illustrations[layout] ? [] : layouts[layout]).map(([x, y, size, tilt], i) =>
    `<img class="tile" src="${icon(marks[i])}" style="left:${x}px;top:${y}px;width:${size}px;transform:translate(-50%,-50%) rotate(${tilt}deg)">`).join('');
  const art = layout === 'lesson'
    ? `<img class="device" src="${icon(marks[0])}"><img class="coach" src="${icon('iro/bronze-wave.webp')}">`
    : layout === 'portrait' || layout === 'score'
      ? `<img class="mascot" src="${icon('iro/' + marks[0] + '.webp')}">`
      : tiles;
  return `<div class="cover ${theme} ${layout}">
    <div class="rings"><div class="halo"></div></div>
    <svg width="1200" height="630">${motifs[layout] || ''}</svg>
    <div class="signature"><img src="${icon('Iro')}">Iro</div>
    <div class="title">${lines.map(line => `<div>${line}</div>`).join('')}</div>
    ${art}
  </div>`;
}
