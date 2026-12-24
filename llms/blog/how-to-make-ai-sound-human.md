---
title: "How to make AI writing sound human: 8 prompt fixes that work"
canonical_url: "https://tryiro.com/blog/how-to-make-ai-sound-human"
site: "Iro AI"
site_url: "https://tryiro.com"
app_store: "https://apps.apple.com/app/id6759628066"
language: en-US
keywords: ["how to make AI sound human", "how to make AI writing sound human", "make ChatGPT sound human", "prompts to make AI write like a human", "make Claude sound human", "AI writing sounds robotic", "how to make AI text sound natural", "AI humanizer alternative"]
date_published: "2026-12-09"
date_modified: "2026-12-09"
reading_time_minutes: 7
author: "Alex Furukawa"
license: "© 2026 Iro AI"
canonical_llm_reference: "https://tryiro.com/llms-full.txt"
pillar: "prompt-engineering"
---

# How to make AI writing sound human: 8 prompt fixes that work

> AI text sounds like AI because of a few habits you can name. Fix them in the prompt, not with a humanizer tool. Here are 8 fixes, a copy-paste prompt and a before-and-after example for ChatGPT and Claude.

**Canonical:** https://tryiro.com/blog/how-to-make-ai-sound-human
**Published:** 2026-12-09
**Reading time:** ~7 min
**Author:** Alex Furukawa — Founder of Iro AI

## TL;DR

- AI writing sounds robotic because of a handful of habits: warm-up openers, filler words, lists of three, the same sentence length over and over, and no real details.
- You fix it with the prompt, not a humanizer tool. Give the AI your reader, a sample of your own writing, a banned-word list and your own facts.
- Then ask it to reread its draft, name the sentences that still sound like AI, and rewrite only those.
- Finish with a two-minute read-aloud pass of your own. It does more than any tool.
- The copy-paste prompt below puts all of this in one message.

## Why AI writing sounds like AI

Large language models write the most likely next word. That makes their default style safe, smooth and generic. Readers spot it from a few tells:

- **Throat-clearing openers:** &ldquo;In today's fast-paced world...&rdquo; or &ldquo;Great question!&rdquo;
- **Filler words:** delve, robust, seamless, leverage, game-changer, tapestry.
- **Rule of three:** every list has exactly three items, every sentence has three adjectives.
- **Even rhythm:** sentence after sentence of the same length.
- **No specifics:** no names, numbers, dates or anything that only you would know.
- **Wrap-up endings:** &ldquo;In conclusion&rdquo; or &ldquo;Ultimately, it's up to you.&rdquo;

Once you can name the tells, you can tell the AI to avoid them.

## Fix 1: Say who's reading and where

&ldquo;Write an email&rdquo; gets a generic email. &ldquo;Write a two-line Slack message to my manager, who's busy and hates fluff&rdquo; gets something a person would send. Name the reader, the channel and the length. [How to write a good AI prompt](/blog/how-to-write-a-prompt) covers the rest of a prompt's structure.

![Give the AI a reader. Who will read it? My manager. Where will they see it? Slack. How long? Two lines. Ask for a short Slack message to a busy manager.](https://tryiro.com/assets/figures/write-for-a-specific-reader.png)

## Fix 2: Paste a sample of your own writing

The fastest way to sound like you is to show the AI how you sound. Paste two or three messages you wrote yourself and add: &ldquo;Match the tone, sentence length and word choice of these samples. Don't copy their content.&rdquo; In ChatGPT you can save this once in custom instructions; in Claude you can save it in a Project or as a style.

## Fix 3: Give it a banned list

Tell it what not to do: &ldquo;Don't use these words: delve, robust, seamless, leverage, landscape, unlock, elevate. Don't start with a question or a compliment. Don't end with a summary.&rdquo; A short banned list does more than &ldquo;sound natural&rdquo;, because &ldquo;natural&rdquo; means nothing to the model.

## Fix 4: Feed it real details

Human writing is specific. Before you ask for a draft, add the facts only you know: the client's name, the number from last week, the thing that went wrong. If the AI has nothing specific, it fills the gap with generic lines.

## Fix 5: Ask for uneven sentences

Add: &ldquo;Mix short sentences with longer ones. Some sentences can be four words.&rdquo; That one line breaks the even rhythm readers notice.

## Fix 6: Allow plain words and contractions

Add: &ldquo;Write the way you'd say it out loud. Use contractions. Pick the plain word over the impressive one.&rdquo;

## Fix 7: Make it edit its own draft

Don't stop at the first draft. Follow up with: &ldquo;Reread your draft. List every sentence that sounds like AI wrote it and why. Then rewrite only those sentences.&rdquo; Models are better critics than first-draft writers, so this second pass catches most of the tells.

## Fix 8: Do the last pass yourself

Read it out loud. Cut the first sentence if it's warm-up. Add one detail from your own day. Two minutes of your editing does more than any humanizer tool.

## Copy-paste prompt

> You're helping me write [what: e.g. a LinkedIn post / an email to a client]. The reader is [who] and they'll read it on [where].Here are samples of my writing. Match their tone, sentence length and word choice, not their content: [paste 2 to 3 samples]Facts to include: [your specifics]Rules: use contractions and plain words. Mix short and long sentences. Don't use: delve, robust, seamless, leverage, landscape, unlock, elevate, game-changer. Don't open with a question, a compliment or &ldquo;In today's world&rdquo;. Don't end with a summary. Keep it under [length].After the draft, list any sentences that still sound like AI and rewrite them.

## Before and after

**Prompt:** &ldquo;Write a message telling my team the launch is moving a week.&rdquo;

**Before:**

> Hi team! I hope this message finds you well. I wanted to reach out to let you know that, after careful consideration, we've made the decision to move our launch date by one week. This will allow us to ensure a seamless and robust experience for our users. Thank you for your understanding and continued dedication!

**After (with the fixes):**

> Heads up: launch moves from the 9th to the 16th. Checkout still breaks on older iPhones and I don't want to ship that. Nothing changes for design. Eng, can we sync tomorrow at 10?

Same news. The second one has a reason, a date, a next step and no filler.

## Does this get past AI detectors?

Sometimes, but that's not the point, and no method is guaranteed. Detectors are unreliable in both directions: they flag human writing too. If your school or job asks you to disclose AI use, disclose it. The goal here is writing people actually want to read.

## ChatGPT or Claude: which sounds more human?

By default, Claude tends to write in a plainer, less salesy voice, and ChatGPT leans on lists and upbeat filler. Both get much better with the fixes above, so the prompt matters more than the model. See [ChatGPT vs Claude](/blog/chatgpt-vs-claude) for the rest of the differences.

## Practice it

Knowing the fixes is the easy part; using them without thinking takes practice. [Iro](/prompt-engineering-app) teaches AI skills in five-minute daily lessons where you write real prompts, get a score and see how to improve them. You get one full lesson a day, free, on iPhone and the web.

For a narrower version of this guide, see [how to write an AI cold email that doesn't sound like AI](/blog/ai-cold-email-that-doesnt-sound-like-ai). If your drafts are vague rather than robotic, [why your AI prompts aren't working](/blog/why-your-ai-prompts-arent-working) is the next place to look.

## FAQ

**What's the best prompt to make AI sound human?**

Give the AI a sample of your own writing, a banned-word list and your real details, then ask it to find and rewrite the sentences that still sound like AI. The full copy-paste prompt is on this page.

**Do I need an AI humanizer tool?**

No. Most humanizers just swap synonyms, which can make text worse. Fixing the prompt and doing a quick read-aloud pass works better and costs nothing.

**Why does ChatGPT keep saying "delve"?**

It's a word models overuse because of how they were trained. Put it on a banned list in your prompt or in your custom instructions.

**Can AI copy my writing style?**

Yes, if you give it real samples. Two or three short pieces you wrote yourself work better than describing your style in words.

## Read next

- [How to write a good AI prompt](https://tryiro.com/blog/how-to-write-a-prompt)
- [Why your AI prompts aren't working](https://tryiro.com/blog/why-your-ai-prompts-arent-working)
- [How to write an AI cold email that doesn't sound like AI](https://tryiro.com/blog/ai-cold-email-that-doesnt-sound-like-ai)
- [ChatGPT vs Claude](https://tryiro.com/blog/chatgpt-vs-claude)

## About the author

Alex Furukawa — Founder of Iro AI. Alex Furukawa is the founder of Iro AI, the gamified app for learning to use AI well. Alex works in private equity real estate, leading the firm's AI initiative and building the automation the team runs on live deals. Alex writes about practical AI fluency: prompting, AI tools, and the daily habits that turn AI from a novelty into hours you get back.
