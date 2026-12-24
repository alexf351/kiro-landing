---
title: "Why is Claude lazy? 5 fixes for short, unfinished answers"
canonical_url: "https://tryiro.com/blog/why-is-claude-lazy"
site: "Iro AI"
site_url: "https://tryiro.com"
app_store: "https://apps.apple.com/app/id6759628066"
language: en-US
keywords: ["why is claude lazy", "claude giving short answers", "claude not finishing tasks", "claude placeholders", "how to make claude give longer answers", "claude stops halfway", "claude would you like me to continue"]
date_published: "2026-12-02"
date_modified: "2026-12-02"
reading_time_minutes: 6
author: "Alex Furukawa"
license: "© 2026 Iro AI"
canonical_llm_reference: "https://tryiro.com/llms-full.txt"
pillar: "prompt-engineering"
---

# Why is Claude lazy? 5 fixes for short, unfinished answers

> Claude cutting corners, leaving placeholders or stopping halfway usually means the request never said what “finished” looks like. Here's how to fix it in about a minute.

**Canonical:** https://tryiro.com/blog/why-is-claude-lazy
**Published:** 2026-12-02
**Reading time:** ~6 min
**Author:** Alex Furukawa — Founder of Iro AI

## TL;DR

- Claude usually gives a short or unfinished answer because the request never said what “finished” looks like, so it picks the safe, short version.
- Give it the full material, a clear finish line (3 to 5 checks the answer must pass), and the length and format you want.
- Ask it to mark each check Met, Missed or Not checked at the end, so it can't quietly skip one.
- Split very big jobs into batches, and start a fresh chat when a conversation has run long.
- To make it stick, save the finish-line rule in Claude's account-wide instructions so every chat starts with it.

## The short answer

You ask Claude for a full landing page and get three sections and a “[add testimonial here]”. You ask it to clean a list of 200 rows and it does 20, then offers to “continue if you'd like”. It feels lazy. It isn't, quite: **Claude is guessing how much you want, and short is the safe guess.**

Anthropic's own [prompting guide](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) says its latest models are trained for precise instruction following, and puts it plainly: “If you want Claude to do more than the task strictly requires, explicitly request it rather than relying on the model to infer this from vague prompts.” So this is a prompting problem, and it's fixable in about a minute.

## The 4 reasons Claude stops short

- **The ask has no finish line.** “Write a landing page” can be done in 100 words or 2,000. Without a definition of done, Claude picks the shortest version that technically answers.
- **It's missing material.** If it doesn't have your testimonials, prices or data, it leaves placeholders or invents them. Placeholders are the honest version.
- **The job is too big for one reply.** Each reply has a length limit, so very long outputs get trimmed or summarized, and Claude may stop and offer to continue.
- **The chat is long.** After many turns, early instructions get less weight, so answers drift shorter and vaguer. In very long chats Claude may also summarize earlier messages to keep going, and small details can drop out. (More on why in our [context window explainer](/blog/what-is-a-context-window).)

## Fix 1: Say the length and format out loud

“About 800 words, five sections with H2 headings, one table” beats “make it detailed”. Numbers are easier to hit than adjectives. More on this in [how to write a good AI prompt](/blog/how-to-write-a-prompt).

## Fix 2: Give it a finish line

Before the task, list 3 to 5 checks you could verify yourself:

- Every one of the 200 rows is in the output.
- No placeholders or brackets.
- Every price matches the list I pasted.

Then ask Claude to mark each check _Met_, _Missed_ or _Not checked_ at the end. It can't quietly skip the one it missed.

## Fix 3: Hand over the material

Paste or attach the real inputs. If something is genuinely missing, tell it what to do: “If a detail is missing, list it at the end instead of inventing it.”

## Fix 4: Split big jobs

Ask for an outline first, approve it, then ask for sections in batches (“rows 1 to 50”, “sections 1 and 2”). Each reply is small enough to finish properly.

## Fix 5: Start a fresh chat and save your rules

If a chat has run for dozens of turns, copy the key facts into a new one. If you want the finish line every time, add it to Claude's account-wide instructions: in Settings, look for the **Instructions** box (Claude's help center lists it under “Your Claude”, or “Account” in the older layout), and it applies to all your chats. Instructions you put in a Project only apply to chats inside that Project. New to Claude? Start with [how to use Claude](/blog/how-to-use-claude).

## Copy-paste prompt: the finish-line template

> Task: [what you want, with the length and format]. Material: [paste or attach everything it needs]. Before you start, write 3 to 5 pass/fail checks that a finished answer must meet. Then do the whole job, with no placeholders and no "I can continue" offers. If something is missing, list it at the end instead of inventing it. Finish with each check marked Met, Missed or Not checked.

**Example (spreadsheet cleanup):**

> Task: clean this list of 214 contacts into a table with columns Name, Company, Email. Material: [pasted list]. Before you start, write 3 to 5 pass/fail checks... (rest of the template)

A good answer opens with checks like “214 rows out”, “no duplicate emails” and “every email has an @”, and ends with each one marked.

## Bonus: get a second opinion

Paste the draft and your checks into a new chat and ask: “Grade this draft against these checks. List every gap.” Send the gaps back to the first chat for one revision. A fresh chat has no stake in the first answer, so it's stricter. If the answers are vague rather than short, the five classic mistakes in [why your AI prompts aren't working](/blog/why-your-ai-prompts-arent-working) are the next place to look.

## Practice it so it sticks

Writing a finish line is a skill, and like any skill it gets faster with reps. [Iro](/prompt-engineering-app) teaches it in 5-minute daily lessons: you write a real prompt, Prompt Lab runs it against a live model and grades it on clarity, specificity, constraints and context, then tells you what to fix. You get one full lesson a day, free, on iPhone and the web.

## FAQ

**Why does Claude give short answers?**

Usually because the request didn't say how long or how complete the answer should be, so Claude picks a safe, short version. State the length, the format and 3 to 5 checks the answer must pass.

**Why does Claude leave placeholders like [add here]?**

It doesn't have the information and won't invent it. Paste the real material, or tell it to list what's missing at the end.

**How do I stop Claude asking "Would you like me to continue?"**

Ask for the whole job with no continue offers, and split very large jobs into batches so each reply can actually finish.

**Does Claude get worse in long chats?**

Answers often drift shorter and vaguer after many turns. Start a fresh chat with the key facts pasted in.

**Is Claude Pro less lazy than the free plan?**

A paid plan gives you more usage and access to larger models, but a vague prompt gets a short answer on any plan.

## Read next

- [Why your AI prompts aren't working](https://tryiro.com/blog/why-your-ai-prompts-arent-working)
- [How to write a good AI prompt](https://tryiro.com/blog/how-to-write-a-prompt)
- [What is a context window in AI?](https://tryiro.com/blog/what-is-a-context-window)
- [How to use Claude: a beginner's guide](https://tryiro.com/blog/how-to-use-claude)

## About the author

Alex Furukawa — Founder of Iro AI. Alex Furukawa is the founder of Iro AI, the gamified app for learning to use AI well. Alex works in private equity real estate, leading the firm's AI initiative and building the automation the team runs on live deals. Alex writes about practical AI fluency: prompting, AI tools, and the daily habits that turn AI from a novelty into hours you get back.
