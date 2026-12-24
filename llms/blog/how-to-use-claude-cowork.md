---
title: "How to use Claude Cowork (step by step, with a brief you can copy)"
canonical_url: "https://tryiro.com/blog/how-to-use-claude-cowork"
site: "Iro AI"
site_url: "https://tryiro.com"
app_store: "https://apps.apple.com/app/id6759628066"
language: en-US
keywords: ["how to use claude cowork", "what is claude cowork", "claude cowork tutorial", "claude cowork vs claude code", "is claude cowork free", "claude cowork beginners guide"]
date_published: "2026-12-19"
date_modified: "2026-12-19"
reading_time_minutes: 6
author: "Alex Furukawa"
license: "© 2026 Iro AI"
canonical_llm_reference: "https://tryiro.com/llms-full.txt"
pillar: "ai-agents"
---

# How to use Claude Cowork (step by step, with a brief you can copy)

> Claude Cowork does multi-step work for you, from a folder of notes to a finished report. Here's who can use it, how to start your first task, and the brief that gets good results.

**Canonical:** https://tryiro.com/blog/how-to-use-claude-cowork
**Published:** 2026-12-19
**Reading time:** ~6 min
**Author:** Alex Furukawa — Founder of Iro AI

## TL;DR

- Claude Cowork is the mode in Claude that works through a multi-step task for you, like turning a folder of notes into a report, instead of just answering.
- It needs a paid Claude plan (Pro, Max, Ultra, Team or Enterprise). It isn't on the free plan.
- Pick Cowork in the message box, give it the files or apps it needs, describe the finished result, check its plan, then check its work.
- The brief matters more than clever wording: say the goal, who it's for, the inputs and what good looks like, and ask Claude to repeat your ask back first.
- Use Manual mode for anything high-stakes, like sending email or changing shared files.

## What is Claude Cowork?

**Claude Cowork is the mode in Claude that does multi-step work for you, like turning a folder of notes into a report, instead of just answering. It needs a paid Claude plan. Pick Cowork in the message box, describe the finished thing you want, give it the files or apps it needs, check its plan, and let it run.**

Cowork is Anthropic's agent mode for everyday knowledge work. Anthropic describes it as bringing Claude Code's agentic abilities to work beyond coding. In plain words: in a normal chat, Claude answers you. In Cowork, you hand Claude a task, and it works through the steps itself, reading files, pulling from connected apps, and producing a finished document, spreadsheet or deck.

If &ldquo;agent&rdquo; is still a fuzzy word for you, start with our plain guide to [agentic AI](/blog/what-is-agentic-ai), then come back.

## Chat, Cowork or Claude Code: which should you use?

| Use | When | Example |
| --- | --- | --- |
| **Chat** | You want an answer or an idea, in a few messages | &ldquo;Explain this contract clause&rdquo; |
| **Cowork** | You want a finished file, built from several inputs | &ldquo;Turn these 12 meeting notes into a one-page project update&rdquo; |
| **Claude Code** | You're building software | &ldquo;Add a login page to my app&rdquo; |



All three run on the same Claude models. The difference is how much of the work Claude carries on its own. New to Claude altogether? Our [beginner's guide to Claude](/blog/how-to-use-claude) covers the basics first.

![Use Chat for answers or ideas, Cowork for a finished file from several inputs, and Claude Code to build software.](https://tryiro.com/assets/figures/claude-chat-cowork-code.png)

## Who can use Cowork?

Cowork is for paid Claude plans only (Pro, Max, Ultra, Team and Enterprise). It isn't on the free plan. According to Anthropic's help pages:

- **Desktop app** (Mac, Windows and Linux): all paid plans.
- **Web and mobile:** Pro, Max, Ultra and Team (in beta on Team). On Enterprise, an owner has to turn it on.

To let Claude work with files on your own computer, the desktop app has to be open. If you close it, a task keeps running but can't reach your local files.

Not sure a paid plan is worth it? Our honest take on [whether Claude Pro is worth it](/blog/is-claude-pro-worth-it) covers that.

## Step 1: Open Claude and choose Cowork

Open Claude on the web, desktop or phone, and pick **Cowork** in the message box. If your message box has no Chat and Cowork options, you're on Anthropic's newer layout, where any conversation can take on a Cowork task, so you can skip this step.

## Step 2: Give it what it needs

Point it at a folder on your computer (desktop app), attach files, or connect the apps the task uses, like Gmail, Slack or Notion. Claude can only see the folders and apps you connect. (Connected apps often work through [MCP](/blog/what-is-mcp), the standard that wires AI into other tools.)

## Step 3: Describe the finished result, not the steps

Say what you want at the end, who it's for, and what good looks like. You don't need to plan the steps for Claude. Use the brief template below.

## Step 4: Read its plan before it runs

Cowork shows its approach first. This is your cheapest moment to fix a misunderstanding: one sentence now saves a redo later.

## Step 5: Check the output like a new colleague's work

Open the file, spot-check two or three facts against the source, and ask for changes in plain words. Treat the first few tasks as a trial run until you trust how it handles your kind of work.

## The brief template that gets good results

Anthropic's own advice is that the gap between a weak and a great result is almost never the wording of your prompt. It's whether Claude has enough context. Copy this and fill it in:

> **Goal:** What I want at the end (a 1-page summary, a spreadsheet, a slide outline).**For:** Who will read it and what they'll do with it.**Inputs:** The folder, files or apps to use, and anything to ignore.**Good looks like:** Length, tone, format, one example if you have it.**Check with me:** Before you start, repeat my ask back to me and ask any questions you have.

That last line comes straight from Anthropic's best-practice guide, and it's the single biggest upgrade for beginners. It's the same skill as [writing a good prompt](/blog/how-to-write-a-prompt): say the goal, the audience and the format before you ask.

![Claude Cowork brief: state the goal, audience, inputs, and what good looks like, then ask Claude to restate the brief and ask questions.](https://tryiro.com/assets/figures/claude-cowork-brief-template.png)

## 3 good first tasks to try

Start with work you already know well, so you can tell if the result is right.

- **Folder to summary:** &ldquo;Read every file in my Q4 notes folder and write a one-page summary of decisions and open questions.&rdquo;
- **Messy to tidy:** &ldquo;Turn these receipts into a spreadsheet with date, vendor, amount and category.&rdquo;
- **Recurring report:** &ldquo;Every Monday, pull last week's numbers from [connected app] into a short update.&rdquo; Type `/schedule` in the task to make it repeat. Scheduled tasks run in the cloud, so your computer doesn't need to be on.

Good Cowork tasks share a pattern: several inputs, a file as the output, a clear idea of what good looks like, and boring middle steps you'd rather not do yourself.

## Stay in control: approvals and safety

Cowork can act, so set how much it asks first. There are three modes:

- **Manual:** Claude pauses and asks you to allow or deny each action.
- **Auto:** Claude keeps working while an automated check reviews each action and blocks unsafe ones. Anthropic notes the check can miss risky actions.
- **Skip:** Claude doesn't pause and nothing checks its actions, except tools you've set to always ask.

For each connected app you can also choose whether Claude may always use a tool, needs approval, always asks, or is blocked. A few habits keep you safe:

- Use Manual for anything high-stakes, like sending email or changing shared files.
- Connect only the folders the task needs.
- By default Claude asks before permanently deleting files in folders you've connected. Leave that on.
- Treat web pages and emails it reads as information, not instructions. If a result looks off, ask Claude to show its sources.

Want an agent that works in the background across your apps instead? See our explainer on [Claude Duet](/blog/claude-duet).

## How much usage does Cowork use?

More than a chat, because a multi-step task does more work. Group related work into one task, start a fresh task for unrelated work, and check **Settings > Usage** to see where you stand.

## Cowork is a skill, not a button

The people who get the most from Cowork aren't the ones with the biggest plan. They're the ones who can describe a task clearly, split it into parts and check the output. That's exactly what [Iro](/prompt-engineering-app) trains, in 5-minute daily lessons with instant feedback on the prompts you write. You get one full lesson a day, free, on iPhone and the web, so your first Cowork brief can be a good one. Want to see where you stand first? Take the [AI IQ test](/quiz).

## FAQ

**Is Claude Cowork free?**

No. Cowork needs a paid Claude plan (Pro, Max, Ultra, Team or Enterprise). It isn't on the free plan.

**What's the difference between Claude Cowork and Claude Code?**

They share the same engine. Claude Code is aimed at developers building software. Cowork is for everyday knowledge work, like documents, spreadsheets and research.

**Does Claude Cowork work on Windows?**

Yes. The desktop app runs Cowork on Mac, Windows and Linux, and you can also use it on the web and in the mobile app on Pro, Max, Ultra and Team plans.

**Can Claude Cowork access my files?**

Only the folders you connect in the desktop app, and only while the app is open. By default it asks before permanently deleting files there.

**Can Cowork run tasks on a schedule?**

Yes. Type /schedule in a task, or use the Scheduled list in the sidebar. Scheduled tasks run in the cloud, so your computer doesn't need to be awake.

**How do I write a good Cowork task?**

Describe the finished result, who it's for, which inputs to use, and what good looks like, then ask Claude to repeat your ask back and ask questions before it starts.

## Read next

- [How to use Claude](https://tryiro.com/blog/how-to-use-claude)
- [What is agentic AI?](https://tryiro.com/blog/what-is-agentic-ai)
- [Claude Duet explained](https://tryiro.com/blog/claude-duet)
- [Is Claude Pro worth it?](https://tryiro.com/blog/is-claude-pro-worth-it)

## About the author

Alex Furukawa — Founder of Iro AI. Alex Furukawa is the founder of Iro AI, the gamified app for learning to use AI well. Alex works in private equity real estate, leading the firm's AI initiative and building the automation the team runs on live deals. Alex writes about practical AI fluency: prompting, AI tools, and the daily habits that turn AI from a novelty into hours you get back.
