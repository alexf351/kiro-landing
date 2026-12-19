// AI fill for the Krillion maker (/krillion-maker#make).
// GET /api/fill?q=<prompt>  ->  { q, answers: "most common\n...\nrarest" }
// Needs ANTHROPIC_API_KEY in the Vercel project. Without it, answers 503 not_configured
// and the maker hides the button's promise with a plain message.
// Cost control: one short request per prompt on Claude Haiku 5.5, thinking off,
// identical prompts served from Vercel's CDN cache for 30 days, and a per-visitor limit.
const Anthropic = require('@anthropic-ai/sdk');

const MODEL = 'claude-haiku-5-5';
const MAX_ANSWERS = 300;
const WINDOW_MS = 10 * 60 * 1000;
const PER_WINDOW = 15;
const hits = new Map(); // ip -> timestamps (per warm instance; a backstop, not a guarantee)

const SYSTEM = `You write answer lists for a Krillion-style trivia game. A player sees one prompt, like "Name a Pixar movie", and types one answer. Every correct answer scores; rarer correct answers score more.

Given a prompt, list every correct answer you can, up to about 250. Small categories get short lists (a prompt about planets has only a handful of answers); broad ones should run long.

Rules:
- One answer per line, nothing else on the line: no numbers, bullets, notes or commentary.
- Order from the answers most people would say first, down to the rarest correct ones last.
- On the same line, add other names or spellings people might type, separated by " / ", e.g. "Spider-Man / Spiderman / Peter Parker".
- Only real, correct answers. No duplicates.
- Keep each line under 80 characters.
- If the prompt is not a fair trivia prompt, or asks for something hateful, sexual or about a private person, reply with exactly: NONE`;

function json(res, status, body, cache) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', cache || 'no-store');
  res.end(JSON.stringify(body));
}

function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < WINDOW_MS);
  if (list.length >= PER_WINDOW) { hits.set(ip, list); return true; }
  list.push(now); hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return false;
}

function clean(text) {
  const seen = new Set();
  const out = [];
  for (let line of String(text).split('\n')) {
    line = line.replace(/^\s*(?:[-*\u2022]|\d+[.)])\s*/, '').replace(/\s+/g, ' ').trim();
    if (!line || line.length > 100 || /^none$/i.test(line)) continue;
    const key = line.split('/')[0].trim().toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(line);
    if (out.length >= MAX_ANSWERS) break;
  }
  return out;
}

module.exports = async (req, res) => {
  if (req.method !== 'GET') return json(res, 405, { error: 'method' });
  const q = String((req.query && req.query.q) || '').replace(/\s+/g, ' ').trim();
  if (q.length < 4 || q.length > 120) return json(res, 400, { error: 'bad_prompt' });
  if (!process.env.ANTHROPIC_API_KEY) return json(res, 503, { error: 'not_configured' });

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (limited(ip)) return json(res, 429, { error: 'slow_down' });

  const client = new Anthropic();
  try {
    const msg = await client.messages.create({
      model: MODEL,
      max_tokens: 6000,
      thinking: { type: 'disabled' },
      system: SYSTEM,
      messages: [{ role: 'user', content: 'Prompt: ' + q }],
    });
    if (msg.stop_reason === 'refusal') return json(res, 422, { error: 'no_answers' });
    const text = msg.content.filter(b => b.type === 'text').map(b => b.text).join('\n');
    const answers = clean(text);
    if (answers.length < 3) return json(res, 422, { error: 'no_answers' }, 'public, s-maxage=86400');
    return json(res, 200, { q, answers: answers.join('\n') },
      'public, max-age=3600, s-maxage=2592000, stale-while-revalidate=86400');
  } catch (err) {
    if (err instanceof Anthropic.AuthenticationError || err instanceof Anthropic.PermissionDeniedError) {
      return json(res, 503, { error: 'not_configured' });
    }
    if (err instanceof Anthropic.RateLimitError) return json(res, 429, { error: 'busy' });
    if (err instanceof Anthropic.APIError) return json(res, 502, { error: 'upstream', status: err.status });
    return json(res, 502, { error: 'upstream' });
  }
};
