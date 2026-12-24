---
title: "How to move your ChatGPT memory to Claude (and check it worked)"
canonical_url: "https://tryiro.com/blog/move-chatgpt-memory-to-claude"
site: "Iro AI"
site_url: "https://tryiro.com"
app_store: "https://apps.apple.com/app/id6759628066"
language: en-US
keywords: ["move chatgpt memory to claude", "import chatgpt memory into claude", "transfer chatgpt memory", "claude import memory", "export chatgpt memory", "switch from chatgpt to claude", "claude memory import"]
date_published: "2026-12-13"
date_modified: "2026-12-23"
reading_time_minutes: 6
author: "Alex Furukawa"
license: "© 2026 Iro AI"
canonical_llm_reference: "https://tryiro.com/llms-full.txt"
pillar: "ai-tools"
---

# How to move your ChatGPT memory to Claude (and check it worked)

> Claude can import what ChatGPT knows about you, on every plan including Free. Here's how to export it, clean it, paste it in and test what Claude kept.

**Canonical:** https://tryiro.com/blog/move-chatgpt-memory-to-claude
**Published:** 2026-12-13
**Updated:** 2026-12-23
**Reading time:** ~6 min
**Author:** Alex Furukawa — Founder of Iro AI

## TL;DR

- Claude can import memory from ChatGPT and other AI tools on every plan, including Free, on the web and the desktop app.
- What moves is a written summary of what ChatGPT knows about you, not your chats or files.
- Clean the list before you paste it: remove other people's details, client data and anything out of date.
- Paste it at Settings > Your Claude > Start import, then ask Claude three test questions to see what it kept.
- Claude's memory leans toward work, so some personal details may not stick.

## What actually moves (and what doesn't)

ChatGPT remembers you in a few ways. **Saved memories** are facts it stored on purpose, like your job or that you prefer short answers. **Reference chat history** is softer: it pulls relevant bits from past chats as you talk. There's no button that sends either one to Claude. What you can do is ask ChatGPT to write out everything it knows about you, and hand that text to Claude.

So what moves is a summary, not your chats. Your old conversations stay in ChatGPT. Your files don't come along either.

Claude also files memories with a lean toward work. Anthropic's own help page says Claude's memory focuses on work-related topics, so it may not keep personal details that have nothing to do with work, and it calls importing experimental, so not every entry may land. Expect most of your work context to come across, and some personal trivia to drop.

![Ask ChatGPT for saved facts, remove sensitive details, choose Start import in Claude settings, then check what Claude remembers in a new chat.](https://tryiro.com/assets/figures/chatgpt-claude-memory-transfer.png)

## Step 1: Ask ChatGPT for everything it knows about you

Open a normal chat in ChatGPT (not a Temporary Chat, which doesn't use your memory by default) and send this:

> List every memory you have stored about me, plus any context you've learned about me from past conversations. Include my preferences for how you answer, my work and projects, tools I use, and anything I asked you to remember. Put it all in one code block, one item per line, with the date you learned it if you know it.

If the list looks thin, follow up with: &ldquo;What else do you know about how I like answers written?&rdquo; Preferences are the part that makes Claude feel like it already knows you.

## Step 2: Clean the list before it leaves

This is the step most guides skip. Read the list line by line and delete:

- anything about other people (a coworker's situation, a family member's health)
- client names, account numbers or anything under an NDA
- old facts that are no longer true (last year's job, a finished project)
- anything you'd rather Claude didn't know

Then tighten the rest with one more prompt in ChatGPT:

> Rewrite this list as short, present-tense facts. Merge duplicates, drop anything outdated, and group it under: About me, How I like answers, My work, Tools I use.

A tidy list imports better than a wall of text, and you get to see exactly what you're handing over. (If you use ChatGPT for client work, [is it safe to put client data in ChatGPT?](/blog/client-data-in-chatgpt) covers what to strip out.)

## Step 3: Paste it into Claude

- In Claude on the web or the desktop app, open **Settings > Your Claude**. On the older layout it's **Settings > Memory**.
- Make sure memory is turned on, then choose **Start import**.
- Paste your cleaned list and choose **Add to memory**.

Claude splits the text into separate memory entries. On the current memory layout they show up shortly after; on the older layout it can take up to 24 hours.

## Step 4: Test what Claude kept

Don't assume it worked. Open a new chat and ask:

- &ldquo;I updated my memory. What did you learn about me?&rdquo;
- &ldquo;How do I like my answers written?&rdquo;
- &ldquo;What am I working on right now?&rdquo;

Compare the answers with your list. If something important is missing, tell Claude directly (&ldquo;Remember that I write for a non-technical audience&rdquo;). If something is wrong, open **Manage** next to Your memory and use the box that asks Claude what to change or remove, or just tell Claude in chat.

## Step 5: Decide what stays on the ChatGPT side

Moving memory doesn't delete it from ChatGPT. If you're leaving for good, go to **Settings > Personalization > Memory** in ChatGPT and delete what you no longer want stored there. OpenAI notes that deleting a chat doesn't necessarily delete a saved memory made from it, so clear both if that matters to you.

## Going the other way: Claude to ChatGPT

It works in reverse too. In Claude, open **Settings > Your Claude** and choose **Manage** next to Your memory, or ask Claude: &ldquo;Write out your memories of me verbatim.&rdquo; Clean the list the same way, then paste it into a ChatGPT chat with &ldquo;Please remember these facts about me&rdquo; and check **Settings > Personalization > Memory** to see what it saved.

Still deciding which one to keep? See [ChatGPT vs Claude](/blog/chatgpt-vs-claude) and [whether Claude Pro is worth it](/blog/is-claude-pro-worth-it).

## The skill underneath this

Memory is just context you don't have to retype. The people who get the most from either assistant are the ones who know what context to give: who the answer is for, what good looks like, what to avoid. (Memory isn't the same as a [context window](/blog/what-is-a-context-window), but both reward clear context.)

That's a prompting skill, and it's the one [Iro](/prompt-engineering-app) teaches in short daily lessons where you write real prompts and get feedback on them. You get one full lesson a day, free, on iPhone and the web. Want to see where you stand first? Take the [AI IQ test](/quiz).

## FAQ

**Can I transfer my ChatGPT memory to Claude for free?**

Yes. Claude's memory import works on every plan, including Free, on the web and the desktop app.

**Does importing move my old ChatGPT conversations?**

No. It moves a written summary of what ChatGPT knows about you. Your chats and files stay in ChatGPT.

**How long does a Claude memory import take?**

A few minutes of your time. On Claude's current memory layout the entries appear shortly after; on the older layout it can take up to 24 hours.

**Why didn't Claude keep everything I imported?**

Claude's memory leans toward work-related topics and may skip personal details, and Anthropic calls importing experimental, so some entries may not land. Tell Claude directly what to remember, or edit its memory in Settings.

**Is it safe to import my memory?**

It's as safe as what you paste. Remove other people's private details, client data and anything confidential before you import.

## Read next

- [ChatGPT vs Claude](https://tryiro.com/blog/chatgpt-vs-claude)
- [How to use Claude](https://tryiro.com/blog/how-to-use-claude)
- [Is Claude Pro worth it?](https://tryiro.com/blog/is-claude-pro-worth-it)
- [What is a context window?](https://tryiro.com/blog/what-is-a-context-window)

## About the author

Alex Furukawa — Founder of Iro AI. Alex Furukawa is the founder of Iro AI, the gamified app for learning to use AI well. Alex works in private equity real estate, leading the firm's AI initiative and building the automation the team runs on live deals. Alex writes about practical AI fluency: prompting, AI tools, and the daily habits that turn AI from a novelty into hours you get back.
