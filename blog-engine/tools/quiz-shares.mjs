// Static Open Graph pages for share actions. The existing /quiz?score=
// handler presents the challenge. No submitted answers or user IDs are stored.
import fs from 'node:fs';
import { covers } from '../artwork/covers.mjs';

const dir = new URL('../../quiz/share/', import.meta.url);
fs.mkdirSync(dir, { recursive: true });
const quiz = 'https://tryiro.com/quiz';
for (let score = 0; score <= 10; score++) {
  const stem = 'ai-rank-score-' + score;
  const [, [, rank, points]] = covers[stem];
  const image = `https://tryiro.com/assets/og/${stem}.png`;
  const title = `Iro AI quiz · ${rank} · ${points}`;
  const alt = `My AI rank is ${rank}. I scored ${points} on the Iro quiz.`;
  fs.writeFileSync(new URL(score + '.html', dir), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<meta name="robots" content="noindex,follow"/>
<link rel="canonical" href="${quiz}"/>
<title>${title}</title>
<meta property="og:type" content="website"/>
<meta property="og:title" content="${title}"/>
<meta property="og:description" content="Can you beat my score?"/>
<meta property="og:url" content="${quiz}/share/${score}"/>
<meta property="og:image" content="${image}"/>
<meta property="og:image:type" content="image/png"/>
<meta property="og:image:width" content="1200"/>
<meta property="og:image:height" content="630"/>
<meta property="og:image:alt" content="${alt}"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:title" content="${title}"/>
<meta name="twitter:image" content="${image}"/>
<meta name="twitter:image:alt" content="${alt}"/>
</head>
<body>
<script>
  const target = new URL('/quiz', location.origin);
  target.search = location.search;
  target.searchParams.set('score', '${score}');
  location.replace(target);
</script>
<a href="/quiz?score=${score}">Take the Iro quiz and try to beat ${points}</a>
</body>
</html>
`);
}
