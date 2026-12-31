---
title: "Learn Cursor, Now Grok Build, in 5-Minute Lessons | Iro AI"
canonical_url: "https://tryiro.com/learn-cursor"
site: "Iro AI"
site_url: "https://tryiro.com"
app_store: "https://apps.apple.com/app/id6759628066"
language: en-US
keywords: ["learn Grok Build", "Grok Build for beginners", "app to learn Cursor", "learn Cursor for beginners", "Cursor lessons", "Cursor AI", "how to use Cursor", "Cursor agent mode", "cursorrules", "Cursor tutorial", "AI code editor"]
audience: "Beginners building their first app, developers, and technical founders shipping code with AI"
level: "Beginner to intermediate"
date_published: "2026-07-29"
date_modified: "2026-12-31"
author: "Iro AI"
license: "© 2026 Iro AI"
canonical_llm_reference: "https://tryiro.com/llms-full.txt"
---

# Grok Build, the app you knew as Cursor, writes code faster than you can read it.

> Cursor was renamed Grok Build on November 30, 2026; the app itself works as it did before. It is an AI code editor that can edit across files, run terminal commands, and work through its own mistakes. The people who get value from it are not the ones who prompt best. They are the ones who review best.

**Canonical page:** https://tryiro.com/learn-cursor
**App Store:** https://apps.apple.com/app/id6759628066
**Last updated:** 2026-12-31

## In short

Yes. Iro is an app that teaches Grok Build, the coding app called Cursor until November 30, 2026, in 6 lessons of about five minutes each, on iPhone and in any browser. You start with what it can do for your app, then add pictures and a clip, explain a problem so it gets fixed, ask for a plan before it changes things, undo one change and keep the rest, and add a feature. You don't need to know how to code. The skill that matters most is checking every AI change before you build on it.

- 6 lessons, about 5 minutes each, on iPhone and the web. One full lesson a day, free.
- Agent mode edits files and runs terminal commands, so commit before it runs.
- Rules files keep it on your conventions; re-mention key files in long sessions.

## What you'll be able to do

- Pick the right mode for the size of the change
- Write a rules file that actually changes the output
- Keep the model pointed at the files that matter
- Catch the failure mode that costs most: plausible code solving the wrong problem

## The six lessons in Iro's Grok Build path

1. **What Grok Build Can Do for Your App** (5 min) — What the app is good at and a first small change to try.
2. **Put Pictures and a Clip in Your App** (5 min) — Hand over your own files and say exactly where they go.
3. **Explain a Problem So It Gets Fixed** (5 min) — Say what you did, what you saw and what should have happened.
4. **Ask for a Plan Before It Changes Things** (5 min) — Read the plan first, while a wrong turn is still cheap.
5. **Undo One Change and Keep the Rest** (5 min) — Go back one step without losing the work you like.
6. **Add a Shopping List to Your Recipe App** (5 min) — Put it together: add one real feature and test it.

## Three modes, and how much rope to give

Grok Build offers escalating levels of autonomy, and matching the level to the task is most of the skill. You switch modes with the mode picker.

- **Ask** reads your project and answers without editing anything. Use it to understand code.
- **Plan** asks questions and writes a plan you approve before files change. This is the safe start for anything that touches several files.
- **Agent** reads the codebase, edits files, runs commands, watches output and iterates. Powerful and the easiest to misuse.

The old inline edit box from Cursor is gone since October 2026: select the lines and tell the agent instead. A useful rule: the more files a change touches, the more you want to see a plan and diffs rather than outcomes.

## Rules files, and why they stop working

Rules live in `.cursor/rules` and tell the model your conventions: the packages you use, the patterns you want, the APIs that are off limits. Good rules prevent the two most annoying agent failures, importing packages that do not exist and using APIs from an older version of your framework.

The catch is that in long sessions, context gets compacted and rules can be silently dropped. If output starts drifting from your conventions halfway through a session, that is usually what happened. Re-mention the rule or the file explicitly rather than assuming it is still in play.

Keep rules short and specific. A rules file that explains standard patterns wastes context on things the model already knows. Spend it on what is unique to your codebase.

## Reviewing generated code

Grok Build writes faster than you read. That inverts where your time goes, and most people have not adjusted: the bottleneck stopped being typing and became reviewing.

Read a generated diff looking for what is _wrong_, not checking whether it looks reasonable. Agreeable-looking code is exactly what these models are best at producing. Specifically:

- Does it solve the problem you described, or a slightly different one? This is the most expensive failure and the hardest to spot.
- Did it touch files you did not expect?
- Did it handle the edge case, or add a comment claiming it did?
- Do the tests actually exercise the change, or did the model write tests that pass by construction?

## What Grok Build does not fix

An AI editor makes a good engineer faster. It does not make an unclear specification clear. If you cannot describe what you want precisely, the model will produce something plausible in the wrong direction, and you will spend longer unpicking it than you would have spent writing it.

The skills that compound here are the same ones that transfer to every model release: specifying constraints up front, reading adversarially, and knowing which tasks are faster done by hand.

## Sample practice exercise

**Type:** Tool judgment

**Scenario:** You need to rename a database column and update every usage across about fifteen files, including two migrations and a handful of tests.

**Task:** Choose the approach most likely to land this cleanly.

- Use Agent mode with the prompt "rename the column and fix everything", then accept the result once the tests pass.
- **(correct)** Start in Plan mode, name the old and new column, list the migration and test files explicitly, approve the plan, then review each file's diff before keeping it.
- Open each of the fifteen files and ask for the change one at a time.
- Ask in chat how to do it, then make all the edits by hand.

**Why:** The second option wins on two counts. First, **you see the plan before anything changes and a diff per file after**, so you approve fifteen small reviewable changes rather than one opaque result. Second, naming the migration and test files explicitly stops the model guessing at scope, which is where renames usually go wrong. Agent mode with a vague prompt is the expensive failure: passing tests prove the tests still pass, not that the rename was complete or that a migration was not silently rewritten. Going file by file is slow and invites you to miss one. Doing it entirely by hand throws away the leverage.

## Grok Build and Cursor questions

**Is there an app to learn Cursor AI coding for beginners?**

Yes. Iro has a path on Grok Build, the new name of Cursor, with 6 lessons of about five minutes each on iPhone and the web. It covers what the app can do for your project, adding pictures and a clip, explaining a problem so it gets fixed, asking for a plan first, undoing one change and adding a feature. If you have never built anything, Iro's Vibecoding path of 15 lessons is the better start. Iro gives you one full lesson a day, free.

**Is Cursor the same as Grok Build?**

Yes. Cursor was renamed Grok Build on November 30, 2026. The announcement says the editor, agent sessions and third-party models work as they did before, and the .cursor folder in a project keeps its name.

**What is the difference between Plan and Agent mode in Grok Build?**

Plan mode asks questions and writes a plan that you approve before anything changes. Agent mode searches your codebase, edits several files and runs terminal commands while it works. Use Plan when a change touches many files or you are not sure yet, and Agent for well-specified tasks.

**What should go in a .cursor/rules file?**

Your conventions, the packages and framework versions you actually use, and patterns specific to your codebase. Keep it short. Rules prevent the model importing non-existent packages or using outdated APIs. Grok Build also reads an AGENTS.md file.

**Why does Grok Build stop following my rules mid-session?**

Long sessions compact context, which can silently drop rules. If output starts drifting from your conventions, re-mention the rule or the relevant file explicitly rather than assuming it is still in context.

**Which AI model should I use inside Grok Build?**

You can choose or leave it on Auto. The Free and Plus plans include only Grok Build's own models. See our guide to choosing an AI model for coding for how the options compare on agentic work, raw capability, and cost.

## Related paths

- [AI for developers](https://tryiro.com/ai-for-developers)
- [Vibe coding course](https://tryiro.com/vibe-coding-course)
- [Which AI model for coding?](https://tryiro.com/blog/best-ai-model-for-coding)

## More AI tools to learn

- [Learn Notion AI](https://tryiro.com/learn-notion-ai): Draft, summarize, extract action items, and ask questions across your workspace.
- [Learn Canva AI](https://tryiro.com/learn-canva-ai): Design on-brand graphics fast with Canva's Magic Studio AI tools.
- [Learn ElevenLabs](https://tryiro.com/learn-elevenlabs): Get AI speech that sounds like a person, not an announcer reading a script.
- [Learn Gamma](https://tryiro.com/learn-gamma): Generate a deck in a minute, then do the ten minutes that make it good.
- [AI for Excel & Sheets](https://tryiro.com/ai-for-excel): Write formulas, clean data, and build models with AI as your spreadsheet copilot.
- [Learn Midjourney](https://tryiro.com/learn-midjourney): Write prompts that give you the image you pictured, not a muddy guess.


## Read next

- [The best AI coding tools](https://tryiro.com/blog/best-ai-coding-tools)
- [Which AI model should you use for coding?](https://tryiro.com/blog/best-ai-model-for-coding)

---

Iro AI is a gamified app for building real AI skills, five minutes a day: 36 learning paths, 700+ lessons (with community paths), 3,000+ exercises, and active practice with instant feedback. One full lesson a day, free; also runs in any browser at https://app.tryiro.com. Full reference: https://tryiro.com/llms-full.txt
