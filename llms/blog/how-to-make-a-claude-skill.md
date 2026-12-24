---
title: "How to make a Claude skill (no code needed)"
canonical_url: "https://tryiro.com/blog/how-to-make-a-claude-skill"
site: "Iro AI"
site_url: "https://tryiro.com"
app_store: "https://apps.apple.com/app/id6759628066"
language: en-US
keywords: ["how to create a claude skill", "how to make a claude skill", "claude skills tutorial", "claude skills for beginners", "claude skills vs projects", "claude skills vs custom gpts", "SKILL.md"]
date_published: "2026-12-19"
date_modified: "2026-12-23"
reading_time_minutes: 6
author: "Alex Furukawa"
license: "© 2026 Iro AI"
canonical_llm_reference: "https://tryiro.com/llms-full.txt"
pillar: "ai-tools"
---

# How to make a Claude skill (no code needed)

> A Claude skill is a saved set of instructions Claude uses by itself when a task matches. Here's how to make your first one, with or without writing a file.

**Canonical:** https://tryiro.com/blog/how-to-make-a-claude-skill
**Published:** 2026-12-19
**Updated:** 2026-12-23
**Reading time:** ~6 min
**Author:** Alex Furukawa — Founder of Iro AI

## TL;DR

- A Claude skill is a saved set of instructions that Claude loads by itself whenever a task matches.
- You can make one by chatting with Claude, or by writing one short file called SKILL.md.
- The description matters most, because that's what Claude reads to decide when to use the skill.
- Skills work on every Claude plan, including Free, once code execution is turned on.

## What is a Claude skill?

A skill is a small folder that teaches Claude how to do one job your way. Inside is a file called `SKILL.md` with plain-English instructions. You can add examples, templates or a script if the job needs them.

The useful part is that you don't have to call it. Claude keeps a short summary of every skill you've turned on. When your request matches one, Claude opens that skill and follows it. If it doesn't match, the skill stays closed and costs almost nothing.

Good first skills are jobs you already explain to Claude over and over:

- Writing in your own tone for emails or posts
- Turning meeting notes into the same summary format every time
- Checking a document against your style guide
- Making flashcards or quiz questions from your study notes

## Skills vs Projects vs custom GPTs vs prompts

These get mixed up a lot. Here's the short version:

- **A prompt** is a one-time instruction. It's gone when the chat ends.
- **A Project** is a workspace with its own files and chat history. It gives Claude background knowledge about one piece of work, but only inside that Project.
- **A skill** is a how-to. It works in any chat, and Claude only loads it when the task fits.
- **A custom GPT** was ChatGPT's version of a packaged assistant, [retired on standard plans on December 11, 2026](/blog/what-replaced-custom-gpts). You opened it on purpose, and it acted as one bot. A Claude skill is closer to a habit Claude picks up when it's needed.
- **MCP** connects Claude to outside apps like Google Drive or GitHub. It gives Claude access. A skill tells Claude what to do with that access. (More on that in our [guide to MCP](/blog/what-is-mcp).)

A simple rule: use a Project for what Claude should know, and a skill for how Claude should work.

## Before you start

- Open Settings, then Capabilities, and turn on **Code execution and file creation** (newer versions call it Create and edit files). Skills need it. On Team and Enterprise plans, an organization owner turns on skills and code execution for everyone.
- Find your skills. In the newest layout, open **Plugins** in the sidebar and filter to skills. Older layouts show them under Customize, then Skills. This is where you add, turn on and delete skills.
- Pick one job. A skill that does one thing well works better than one that tries to do everything.

## Way 1: let Claude build the skill for you

This is the easiest route, and you don't need to touch a file.

- **Start a new chat and say what you want.** For example: “Help me make a skill that turns my class notes into 10 quiz questions with answers.” Attach anything that shows how you like it done, like a sample quiz or a style guide.
- **Answer Claude's questions.** Claude may ask when you'd use the skill and what a good result looks like. Give real examples. The more specific you are, the better the skill.
- **Let Claude build it.** Claude writes the SKILL.md file, organizes your examples and packages it as a skill.
- **Save it and test it.** Save the skill to your skills. If you don't see a save option, download the file and upload it the way Way 2 shows. Then start a fresh chat and ask for the task in your normal words, without naming the skill. Open the steps Claude shows to see whether it loaded the skill.
- **Fix and repeat.** If the result is off, tell Claude what to change and ask it to update the skill.

## Way 2: write the SKILL.md file yourself

If you'd rather see exactly what's inside, a skill is just a text file. Here's a template you can copy and edit:

Then:

- Make a folder with the same name as the skill (here, `quiz-from-notes`) and save the file inside it as `SKILL.md`.
- Zip the folder itself, so the folder sits at the top of the zip, not loose files.
- Upload the zip. In the newest layout, open Plugins, choose Add, then Upload plugin. In the older layout, go to Customize, then Skills, choose +, then Create skill and Upload a skill.
- Turn the skill on and test it in a new chat.

Two limits to know: the name can be up to 64 characters, and the description up to 1,024.

![The quiz-from-notes folder contains SKILL.md with its name, description, steps and rules. Zip the folder, not the loose file.](https://tryiro.com/assets/figures/claude-skill-folder.png)

## How to make Claude actually use your skill

Most skills that “don't work” have a weak description. Claude reads only the description until it decides a skill fits, so the description has to say when to use it, not just what it is.

- **Weak:** “Quiz helper.”
- **Better:** “Turns study notes into a 10-question quiz with an answer key. Use when someone shares notes or a reading and asks for a quiz, practice questions or a self-test.”

Three more fixes:

- **Use the words you'd really type.** If you say “flashcards,” put “flashcards” in the description.
- **Keep one skill to one job.** Two jobs in one skill confuse the trigger.
- **Put long examples in separate files.** Claude only opens extra files when it needs them, which keeps the main instructions short and clear.

## Is it worth learning?

Yes, if you use Claude a few times a week. A skill is really a prompt you write once and reuse, so the better you are at writing clear instructions, the better your skills get. That's the same habit behind every good prompt: say the goal, give an example, and set the rules.

If you want to practice that habit in short daily lessons, Iro teaches prompting in bite-size, game-style rounds on iPhone and the web, and you get [one full lesson a day, free](/). New to Claude itself? Start with our [beginner guide to Claude](/blog/how-to-use-claude).

## FAQ

**Are Claude skills free?**

Yes. Skills work on Claude's Free, Pro, Max, Ultra, Team and Enterprise plans. Code execution (the setting called Code execution and file creation, or Create and edit files) has to be turned on.

**Do I need to know how to code to make a Claude skill?**

No. You can ask Claude to build the skill through a normal chat, or write a short SKILL.md file in plain English. Code is only needed if you want the skill to run a script.

**What's the difference between a Claude skill and a Claude Project?**

A Project holds background files and chats for one piece of work. A skill holds step-by-step instructions that work in any chat, and Claude only loads it when your request matches.

**Are Claude skills like custom GPTs?**

They're similar in that both package instructions you reuse. The difference is that you opened a custom GPT on purpose, while Claude picks up a skill by itself when the task fits. OpenAI retired custom GPTs on standard plans on December 11, 2026.

**Why isn't Claude using my skill?**

Usually the description is too vague. Say plainly when the skill should be used, with the words you'd actually type, then test it in a new chat. You can also mention the skill by name in your request.

**Can I share a skill with my team?**

On Team and Enterprise plans, yes. Open the menu next to the skill in your list and choose Share. The people you share with can use it but not edit it, and admins can also make a skill available to the whole organization.

## Read next

- [How to use Claude](https://tryiro.com/blog/how-to-use-claude)
- [What is MCP?](https://tryiro.com/blog/what-is-mcp)
- [ChatGPT vs Claude](https://tryiro.com/blog/chatgpt-vs-claude)
- [Move your ChatGPT memory to Claude](https://tryiro.com/blog/move-chatgpt-memory-to-claude)

## About the author

Alex Furukawa — Founder of Iro AI. Alex Furukawa is the founder of Iro AI, the gamified app for learning to use AI well. Alex works in private equity real estate, leading the firm's AI initiative and building the automation the team runs on live deals. Alex writes about practical AI fluency: prompting, AI tools, and the daily habits that turn AI from a novelty into hours you get back.
