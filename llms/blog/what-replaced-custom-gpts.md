---
title: "What replaced custom GPTs in ChatGPT?"
canonical_url: "https://tryiro.com/blog/what-replaced-custom-gpts"
site: "Iro AI"
site_url: "https://tryiro.com"
app_store: "https://apps.apple.com/app/id6759628066"
language: en-US
keywords: ["what replaced custom gpts", "how to make a custom gpt", "how to create a custom gpt", "custom gpt retired", "custom gpts gone", "custom gpt alternative", "chatgpt projects", "chatgpt plugins", "gpt not found"]
date_published: "2026-12-20"
date_modified: "2026-12-20"
reading_time_minutes: 7
author: "Alex Furukawa"
license: "© 2026 Iro AI"
canonical_llm_reference: "https://tryiro.com/llms-full.txt"
pillar: "ai-tools"
---

# What replaced custom GPTs in ChatGPT?

> OpenAI retired custom GPTs on December 11, 2026. Projects took over for personal workflows and plugins for reusable ones. Here's how to rebuild yours.

**Canonical:** https://tryiro.com/blog/what-replaced-custom-gpts
**Published:** 2026-12-20
**Reading time:** ~7 min
**Author:** Alex Furukawa — Founder of Iro AI

## TL;DR

- You can't make a new custom GPT anymore. Free, Go, Plus and Pro accounts can't create them, and GPTs retired on standard plans on December 11, 2026 at 10 a.m. Pacific.
- Use a ChatGPT Project for your own repeat work. Every plan has Projects, including Free.
- Use a plugin for workflows you reuse or share. Migrated GPTs became plugins: instructions turned into a skill, files into reference files.
- Your old chats with a GPT are still in your history, but the GPT and its setup are gone unless you saved a copy.

## What replaced custom GPTs in ChatGPT?

**Two things replaced custom GPTs: Projects for your own repeat work, and plugins for workflows you want to reuse or hand to a team.** A Project holds your instructions and files in one place, and every plan has them, including Free. A plugin packages instructions as a skill, plus reference files and connected apps, and it's what OpenAI moves old GPTs into.

If you came here to make a custom GPT, you can't anymore. Don't go looking for the old GPT builder. The steps below rebuild the same thing as a Project in about 10 minutes, or as a plugin if your plan lets you make one.

## Can you still make a custom GPT?

No. Here's what OpenAI's Help Center says:

- **Personal accounts:** Free, Go, Plus and Pro accounts can't create or publish new GPTs ([Creating and editing GPTs](https://help.openai.com/en/articles/8554397-creating-and-editing-gpts)).
- **October 26, 2026:** new GPT creation ended for affected Enterprise workspaces, except FedRAMP.
- **December 11, 2026 at 10 a.m. Pacific:** custom GPTs retired on standard plans. Voice with custom GPTs ended the same day.
- **February 28, 2027:** FedRAMP workspaces and Enterprise workspaces with an approved deferral retire. It's also the last day Enterprise admins can migrate GPTs, but that doesn't bring back GPTs that already retired. If your workspace got its own notice, follow that.

What you'll see now ([retirement and migration FAQ](https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq)):

- **Old GPT links:** a GPT that wasn't migrated shows Not Found. A migrated one opens the plugin's details, but only if you have access to that plugin. It doesn't open the original GPT.
- **The GPT directory:** chatgpt.com/gpts now sends you to Plugins.
- **Old chats:** your conversations with a GPT stay readable in your chat history. That doesn't bring the GPT back, and you can't move those chats into a Project.

If a guide tells you to click Explore GPTs, then Create, it was written before the change.

## Project or plugin: which one should you use?

|  | ChatGPT Project | ChatGPT plugin |
| --- | --- | --- |
| Best for | Your own repeat work, like a writing helper or a study buddy | A workflow you call by name or share with a team |
| Who can make one | Every plan, including Free | Business, Enterprise and Edu, if your workspace allows it. Create plugin also shows on Pro on the web. Plus isn't confirmed (see below) |
| Your old instructions | Paste them into Project settings | Become the plugin's skill |
| Your old files | Add them as project sources (Free 5, Go and Plus 25, Pro and work plans 40) | Become reference files |
| Apps and actions | No custom actions | Connected apps come along. Custom actions must be rebuilt |
| Sharing | You can share a Project with other people | Starts private. Sharing and publishing need separate permissions |



A simple rule: if it's just for you, make a Project. If a team will use it, or it needs to reach other apps, make a plugin. File limits are from OpenAI's [Projects help page](https://help.openai.com/en/articles/10169521-projects-in-chatgpt).

## What a custom GPT really was

A custom GPT was three things stuck together:

- **Instructions:** a long prompt that told ChatGPT who to be and how to answer.
- **Knowledge:** files it could read, like a style guide or a price list.
- **Tools:** web search, image making, code, and sometimes custom actions that called other apps.

The instructions did most of the work. That's good news, because instructions are just a [well-written prompt](/blog/how-to-write-a-prompt), and you can move a prompt anywhere.

## If your GPT was migrated to a plugin

Some GPTs were moved into plugins before they retired. Here's what carried over, per OpenAI's [migration FAQ](https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq):

- **Instructions** became a skill inside the plugin.
- **Knowledge files** became the plugin's reference files.
- **Connected apps** came along, but each app still needs its own access and sign-in.
- **Custom actions** and the **model you picked** didn't transfer. Neither did sharing settings or the public link.
- **Drafts** didn't transfer. Migration used the last published version of the GPT.

A newly migrated plugin starts private, so people who used your GPT don't get it automatically. After December 11, 2026, migrating inside ChatGPT is only open to deferred customers. Enterprise admins can still migrate through the ChatGPT Admin plugin until February 28, 2027.

![GPT migration: instructions became a skill, knowledge files became reference files, connected apps came over but still require access, and custom actions and the selected model did not transfer.](https://tryiro.com/assets/figures/custom-gpt-migration-map.png)

## Step 1: Get your instructions back

There's no download for a retired GPT's setup. Look in these places:

- The doc or note where you first wrote it.
- Old chats where you pasted the instructions to test them. They're still in your history, so you can copy the text out.
- A teammate who copied it.

If you can't find it, reread your best old chats with the GPT. You'll rebuild the instructions from what it did well.

## Step 2: Rewrite the instructions as one clear prompt

Use this shape. It works in ChatGPT, Claude and Gemini:

The example is the line people skip, and it's the one that makes answers match what you want. [One good example](/blog/prompt-engineering-patterns) beats a paragraph of rules.

## Step 3: Rebuild it as a ChatGPT Project

This is the quickest swap, and it works on every plan. On the web:

- **Create the project.** Hover over Projects in the sidebar and click the + button. Name it after your old GPT, then select Create project.
- **Add your instructions.** Open the project, select the ⋯ menu in the upper right, then Project settings. Paste the prompt from Step 2 into Instructions. They only apply inside this project.
- **Add your files.** Upload your style guides, price lists and examples as project sources. You can add up to 10 files at a time.
- **Test it.** Start a chat inside the project and ask the kind of question you used to ask the GPT.

On the phone app's new layout, Projects is under More ([OpenAI mobile guide](https://help.openai.com/en/articles/20001723-using-the-new-experience-in-the-chatgpt-mobile-app)). Steps from OpenAI's [Projects help page](https://help.openai.com/en/articles/10169521-projects-in-chatgpt).

## Step 4: Or build a plugin for reusable workflows

If you're on a Business, Enterprise or Edu plan and your workspace permissions allow it:

- Open **Plugins** in the sidebar, select **+**, then **Create plugin**. Or start a chat with @Plugin Creator (OpenAI says to install Plugin Creator from the plugin directory first).
- Describe the plugin in one message: its name, what its skill should do, and which apps it should connect to.
- Paste your instructions from Step 2 as the skill, and add your files as reference files.
- Test it in a chat before you share it.

A few things to know, from OpenAI's [plugins help page](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt):

- **Making isn't publishing.** New workspace plugins start private. Sharing and publishing to your workspace need their own permissions, and publishing to the workspace directory doesn't make a plugin public.
- **Pro and Plus:** Create plugin shows on Pro on the web. OpenAI also says anyone, on any plan, can make a plugin around an app hosted on ChatGPT Sites. We couldn't confirm the general Create plugin flow on Plus, so check your own sidebar.
- **Custom actions:** they don't come back as they were. You'll need a supported app or an MCP app instead. New to that? Read [what MCP is](/blog/what-is-mcp).

## Step 5: Test it the same way every time

Before you trust the new version, run the same three questions through it that you used to ask the old GPT. Compare the answers. If something's off, change one line of the instructions at a time.

## Using Claude too?

The same prompt works there. A [Claude Project](/blog/how-to-use-claude) holds instructions and files the way a ChatGPT Project does. If you want instructions Claude picks up by itself in any chat, make a [Claude skill](/blog/how-to-make-a-claude-skill).

## The skill that outlasts every product change

GPTs came and went in about three years. The prompt inside them kept working. Writing clear instructions, giving one good example and checking the output are habits you take from tool to tool.

That's what Iro teaches, in 5-minute lessons with hands-on prompt practice on iPhone and the web. You get [one full lesson a day, free](/), so you can get better at the part that doesn't get retired.

## Sources

- OpenAI Help Center, [Custom GPT retirement and migration FAQ](https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq) (retirement dates, links, old chats, what migrates), checked December 20, 2026.
- OpenAI Help Center, [Creating and editing GPTs](https://help.openai.com/en/articles/8554397-creating-and-editing-gpts) (who can create GPTs), checked December 20, 2026.
- OpenAI Help Center, [Plugins in ChatGPT](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt) (creating, sharing and publishing plugins), checked December 20, 2026.
- OpenAI Help Center, [Projects in ChatGPT](https://help.openai.com/en/articles/10169521-projects-in-chatgpt) and [the new ChatGPT mobile app experience](https://help.openai.com/en/articles/20001723-using-the-new-experience-in-the-chatgpt-mobile-app) (creating projects, instructions, file limits), checked December 20, 2026.
- A signed-in check of ChatGPT Pro on the web in December 2026 (GPT directory redirect, Create plugin, Create project).

## FAQ

**Can I still make a custom GPT in ChatGPT?**

No. Free, Go, Plus and Pro accounts can't create or publish new GPTs, and custom GPTs retired on standard plans on December 11, 2026 at 10 a.m. Pacific. Make a ChatGPT Project or a plugin instead.

**What replaced custom GPTs?**

Projects for personal workflows and plugins for reusable ones. A Project holds your instructions and files. A plugin packages instructions as a skill, with reference files and connected apps, and it's where migrated GPTs went.

**Why does my old GPT link say Not Found?**

That GPT wasn't migrated before it retired. A migrated GPT's link opens the new plugin's details instead, but only if you have access to that plugin.

**Can I still see my old chats with a custom GPT?**

Yes. They stay readable in your chat history. That doesn't bring the GPT back, and you can't move those chats into a Project, but you can copy text out of them.

**What carries over when a GPT is migrated to a plugin?**

Instructions become a skill, knowledge files become reference files, and connected apps come along (each still needs its own access). Custom actions, the selected model, sharing settings and drafts don't carry over. Migration uses the last published version.

**Can Plus users make a ChatGPT plugin?**

Business, Enterprise and Edu users can, if their workspace allows it, and Create plugin shows on Pro on the web. OpenAI says any plan can make a plugin around an app hosted on ChatGPT Sites, but the general Create plugin flow on Plus isn't confirmed. A Project works on every plan.

**When do FedRAMP and deferred Enterprise workspaces lose custom GPTs?**

February 28, 2027. That's also the last day Enterprise admins can migrate GPTs through the Admin plugin, but it doesn't extend access to GPTs that already retired. Follow any notice your workspace received.

**Can I use Claude instead?**

Yes. A Claude Project holds instructions and files the same way. Paste the prompt from Step 2 and add your files, or turn the instructions into a Claude skill.

## Read next

- [How to use ChatGPT](https://tryiro.com/blog/how-to-use-chatgpt)
- [How to write a prompt](https://tryiro.com/blog/how-to-write-a-prompt)
- [How to make a Claude skill](https://tryiro.com/blog/how-to-make-a-claude-skill)
- [What is MCP?](https://tryiro.com/blog/what-is-mcp)

## About the author

Alex Furukawa — Founder of Iro AI. Alex Furukawa is the founder of Iro AI, the gamified app for learning to use AI well. Alex works in private equity real estate, leading the firm's AI initiative and building the automation the team runs on live deals. Alex writes about practical AI fluency: prompting, AI tools, and the daily habits that turn AI from a novelty into hours you get back.
