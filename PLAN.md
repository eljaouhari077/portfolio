# Portfolio plan

Status: plan agreed with the user, 29 December 2026. Step 2 (home page in English) is built and approved (29 December 2026). Steps 3 and 4 (the seven stories) are built and approved (29 December 2026). Step 5 is complete. The user confirmed email delivery and authorized launch on 30 December 2026.

Where this file and the sample (`prototypes/clickable/sample.html`) differ, this file wins. The sample stays the reference for style and motion.

## Idea

Each part of Hypefury is a small line-drawn machine. The site shows the engineering instead of listing it.

- **For:** hiring managers for remote senior full-stack roles first, freelance clients second.
- **Style:** white page, black line drawing, one orange accent (`#ff9100`; the user tried yellow, then went back to orange, 30 December 2026), bold sans type (Figtree).
- **At launch:** Hypefury (opens first) and Seera. The user's own AI projects stay hidden until finished, then join as new project buttons.
- **Language:** English.

## Stack

- Astro and Tailwind. One small plain CSS file for the drawing animations, a little TypeScript for the buttons. No React, Vue or animation library.
- Projects are Markdown files with a `draft` switch. No blog.
- Hosting: Cloudflare free plan, at `eljaouhari.dev` (the user owns it, already in Cloudflare).
- Visitor stats: Cloudflare's, without cookies.
- Link preview image: one of the redrawn machines, with name and role.

## Pages

**Home**, in this order:

1. Intro: name, role and "open to remote roles", email, one short headline. No photo for now (user, 29 December 2026). The role line says "7+ years" (user, 30 December 2026). The projects follow under the title "Professional projects" (user, 30 December 2026). The user rejected three wordier versions, one of them for the headline, subtext and two buttons typical of AI-made sites (29 December 2026).
2. Projects: one button per project, Hypefury selected first. The chosen project opens below, top to bottom, with nothing to click to see the work. The buttons stay on screen while scrolling through a project (asked for by the user, 29 December 2026).
   - Hypefury: the seven parts, each with its drawing, and two or three sentences on what the user built, with one detail that shows judgement. Order: User interface (called "The dashboard" until 30 December 2026), Publishing, AI writing, Billing, Integrations, Team access, Keeping it running (AI writing moved up by the user, 29 December 2026). The dashboard comes first so the page does not open on publishing. It was called "The app" until the user found that unclear. Users, subscriptions and architecture ownership are in the line under the project buttons. No mentoring (user, 29 December 2026). Say "much of the architecture", never all of it.
   - Seera: one drawing with one short text on what was built, then, after some scrolling, a small resume editor that visitors can use. The user found four more steps too much (29 December 2026).
3. How I work with AI (six steps, and three regular jobs).
4. Pick a tool: choosing one lights up the parts that used it. Kept to 14 important tools (Serverless added by the user, 30 December 2026): the user found 22 too many (29 December 2026). NestJS and Redis stay out: never used at work.
5. Contact: photo, email, LinkedIn, GitHub, CV button.

**Three stories** (seven until 30 December 2026, see revision 5), for User interface, Publishing and AI writing, opening in place on the home page. There are no part pages: the user did not want to leave the page to read more (29 December 2026).

- "See how it works" opens the story under its part and becomes "Close". One story is open at a time. It unrolls in about half a second (asked for by the user, 29 December 2026).
- User interface and Publishing play by themselves and can be touched: see revision 5. AI writing still has its steps, the hard part, then the choice and the tools in one line each.
- Each story has its own address, such as `/#publishing`.
- "Production" is now called "Keeping it running": the user disliked the old title.

Also a "page not found" page.

### Draft wording for the intro

- Headline: "I build web products and keep them running."
- Availability (approved, now in the contact section): "Open to remote senior full-stack roles. Also available for freelance projects."

### Decided, with reasons

- The site must not revolve around publishing. "Thousands of posts a day" belongs in the Publishing part, not in the headline.
- No game on the home page for now.
- Projects come before the AI section: proof first. Revisit if the user mainly applies for AI-focused jobs.

## Drawings

Redraw all of them as clean vector lines, traced from the approved images, with the same look. No new image generation. Animations are short and fast: each plays when it appears, and on mouse-over, then stops. The user approves one drawing before the rest are made. The small drawings in "Pick a tool" play only on mouse-over: eight in a row would be too much.

## Build steps

Commit and push each step to a branch: a push to `main` goes online. The user looks after steps 2 to 6.

1. Save the plan. Done.
2. Home page in English, with one new drawing. Built and approved. All drawings are now clean vector lines, in `src/components/drawings/`.
3. The Publishing story. Built and approved.
4. The other six stories. Built and approved.
5. Link preview image (the app machine) and final checks. Built; the image is approved (29 December 2026). Speed (60 frames a second on a computer slowed 6 times), phone widths, keyboard, links and reading without JavaScript were checked on 29 December 2026. Firefox passed a short check. The tests also ran on Safari's engine (WebKit, in Playwright's Docker image): 60 of 61 pass, and the last one is a rounding difference of 0.3% in a button that is fully visible. The user tried it on their own phone and it looks good (29 December 2026). The user confirmed receipt of the test email on 30 December 2026.
6. The revisions below.
7. Launch on Cloudflare, only after the user's yes.

### Revisions agreed on 30 December 2026

Build in this order and show the user each one before starting the next. The user requested a site-wide rewrite on 30 December. The shorter copy is in the site files for review. Keep the focus on what was built and why it mattered. Save implementation details for interviews.

1. **Navigation:** "Projects", "How I work with AI" ("AI workflow" on phones, to stay on one row), "Tools", "Contact", and a CV button. "Projects" was added by the user on 30 December 2026. The email leaves the top. It scrolls away with the page, because the project buttons already stay on screen. On a phone the links sit under the name, with no hidden menu. The CV is a copy of the default CV in career-ops with the site email and no phone number: `npm run cv` makes it.
2. **Dark theme:** follows the visitor's system, with a sun/moon button in the navigation that remembers the choice. The page is deep navy (`#14213d`), and the text and the drawing outlines are cream (`#f3f1ea`). The main color stays for fills, buttons and underlines. The user picked this after rejecting the near-black page with orange, which looked like Pornhub (30 December 2026). Use “Switch to dark theme” and “Switch to light theme” for screen readers.
   A color picker next to it offers eight main colors. Orange is the default, and the choice is kept (user, 30 December 2026).
3. **"Talk to me":** the user's photo, sharpened with AI to 1024 x 1024 (the user chose it over the real original, which is in `~/Pictures/profile-photo/`, 30 December 2026), on a work badge that hangs from a nail and swings when it comes into view, and a second CV button. The user picked the badge from five versions on branch `talk-variants` (30 December 2026). No photo at the top.
4. **"How I work with AI"** names the tools and describes the way of working in general, with no examples from this site (user, 30 December 2026). Six steps (plan, split, build, review, QA, ship) under one drawing: the plan (two crossed-out versions behind the third, picked by the user from six on branch `plan-variants`) splits into tickets that ride along tracks, with words at each stop, and one is sent back for a fix. The user picked it as version 4b; the prototypes are on branch `ai-prototypes`. On phones it runs top to bottom, and moves without scrolling. Below it, "Regular upkeep" is a house with one job per floor: a post lifts a sagging beam (architecture), an open window shuts (security audit), and a hatch replaces the written note and keeps a mouse from the cheese (learning from past sessions). It is the calm house, picked by the user on 30 December 2026 from five on branch `house-variants`, after a first five on `time-variants`. No generated images.
5. **Stories show, they don't tell** (user, 30 December 2026). This replaces the steps, the hard part, the choice and the tools. Each story is one small picture with a timeline on top, and the same object travels from step to step. A few words per step at most. **All three stories play by themselves** (user, 30 December 2026): they must be very easy to understand, with nothing to work out and nothing the visitor has to do. A story starts when it is open and on screen, plays once and stops on the finished last step, with a small Pause and Play again. **They can also be touched, and are a bit faster** (user, 30 December 2026): 11 seconds for User interface and 12 for Publishing. The visitor can move the post, pick an answer, choose networks, turn the clock or raise the signal. The film waits while they do, then goes on with their choices about a second later. The timeline can be tapped but no caption asks for it. User interface: a post goes through Plan, Stay in sync, Reply and Measure. The user picked version B, "One app", on branch `app-story-variants`. The version the visitor played was approved on 30 December 2026. The one that plays by itself and can be touched is built on branch `app-story` and waits for approval. Publishing: the user picked version B, "Station", from four on branch `publishing-story-variants` (30 December 2026). It is built on branch `app-story`, plays by itself with all six networks, can be touched, and waits for approval. AI writing: the user picked "Highlighter", version D on branch `ai-story-variants`, made simpler (30 December 2026): an idea, three old posts with the baker's phrases marked, then a new post with the same phrases that gets shortened. It is built on branch `app-story`, plays by itself in about 12 seconds, lets the visitor pick one of three ideas, and is approved (user, 30 December 2026). **Only three parts have a story: User interface, Publishing and AI writing** (user, 30 December 2026). Seven small games were too many. The three come first on the page, and the other four parts keep their text and drawing. The steps agreed for all seven, written before the stories played by themselves, the last four in case they are wanted later (Billing has four prototypes on branch `billing-story-variants`):
   - **Billing**, a customer's plan: Choose a plan; Pay, and the plan turns on (no Stripe or Paddle switch); Add the team, the bill grows with each seat; Change or cancel, updated right away. Simple shapes, no real plans or prices.
   - **Publishing**, a post: Prepare (photo, networks); Schedule (turn a clock); Publish (one copy per network); Recover (one network is down, its copy waits, the visitor switches the network back on and it goes out by itself).
   - **AI writing**, an idea: Pick an idea (topic, tone); Find your style (the closest old posts slide out); Write (several drafts); Choose (a draft that is too long gets shortened, then edit or schedule). Sample drafts written in advance and labelled as samples, no real AI.
   - **Integrations**, an account: Log in (plug it in); Upload (a video in pieces, carries on after a cut); Publish (the post changes shape per network); Measure (likes and replies come back to one place).
   - **Team access**, a writer's post: Invite (manager and writer badges); Suggest (the gate stays shut, send it to the owner); Approve (stamp it, the gate opens, the writer can't change it any more); Protect (as manager: the calendar opens, billing and deleting the account stay locked).
   - **Keeping it running**, a bug drawn as an insect: Notice (a post breaks, tap the alert); Find (follow the trail back); Fix (take the bug out, damaged posts are repaired); Prevent (a test stops the same bug).
   - The break buttons are gone.
6. **Launch:** done on 30 December 2026, before steps 2 and 3 (user's choice). Later steps are built on a branch and go online when merged to `main`, after the user's yes.

7. **Main texts**, agreed with the user one by one (30 December 2026): the role line, the headline, the Hypefury line and the eight part texts. Name every kind of work the user did on a part, without technical detail: retries and duplicate payment messages stay in the stories. Do not start text after text with "Built". The user confirmed they built the team roles as well as the approvals. Managers could schedule posts, so never say the owner approved everything.
8. **Drawings:** each should act out its text. Team access is redrawn: one row per person, with a switch for each right (the user picked E of five, branch `access-drawing-variants`, 30 December 2026). Billing is redrawn: a card goes into a card reader, a tick appears and a receipt comes out (the user picked B of five, branch `billing-drawing-variants`, 30 December 2026). Integrations is redrawn: one app sends its post to six screens (the user picked B of five, branch `integrations-drawing-variants`, 30 December 2026). User interface is redrawn: an app with a calendar, a message and a bar chart, which appear in turn (the user picked D of five, branch `ui-variants`, 30 December 2026). Keeping it running is redrawn: a pipe leaks, a clamp stops it and the pressure comes back (the user picked D of five, branch `production-drawing-variants`, 30 December 2026). Publishing, AI writing and Seera stay as they are.

French is off the plan (user, 30 December 2026). The site launches in English.

## Hypefury facts, from `~/career-ops` (29 December 2026)

- 2019 to 2026, senior from 2023. The job has ended, so use the past tense.
- Two products. In the second, every network stands on its own. The site never mentions that there were two (user, 29 December 2026).
- Seven parts. "User interface" covers the editor, inbox, analytics and live updates.
- Express and PostgreSQL belong to the Paddle backend only, not the first Stripe version. Vue 3 and Nuxt 3 came with the second product, from 2024.
- Billing: the Stripe integration and the Paddle backend, running side by side. Active Stripe customers stayed on Stripe, and the Paddle team moved them later. Never say this work migrated them.
- Team access: an approval sent by hand by a ghostwriter was refused, like a manager's delete request (user, 29 December 2026).
- Part texts: what was built, how it worked, why that mattered. Simple sentences with one real engineering problem, short (user, 29 December 2026). Say "writer" on the site, not "ghostwriter": visitors may not know the word.
- Project texts do not use "I", like the CV. The headline, "How I work with AI" and the tools section are the user speaking and keep it (user, 29 December 2026).
- Say "built", never "first version" (user, 29 December 2026). Teammates extended publishing and billing later: say so if asked, not on the site (user, 29 December 2026), and never claim "alone".

## AI

- **AI writing (Hypefury part, real RAG, used by customers):** old posts go in, the closest ones light up, a new draft comes out. It runs, it does not break.
- Story: embeddings of the user's past posts in Postgres (pgvector); the closest ones go to the model as examples; the user picks GPT, Claude or Gemini with their own key; several versions; code checks the length; the user approves before anything goes out.
- Limits: say "I built it", never "alone". Quality was judged by hand, so claim no evals and no AI judge. No usage numbers.
- **How I work with AI (its own home page section, asked for by the user):** six steps: plan, split into small tickets, build with tests first, review by several models, QA by an agent, check the risky parts by hand and ship. Source: "Agentic Engineering Workflow" in `article-digest.md`.
- **Own AI projects (evals, MCP):** hidden until finished.

### The double-post fix (confirmed by the user, 29 December 2026)

This was "the hard part" of the Publishing story, which no longer tells it. Twitter accepted a tweet, but the app failed before saving its ID, so the retry sent it again. In April 2025 the user changed the order: remove the job once Twitter confirms, then save the ID. State the cost: a thread can stop partway instead of posting twice. Never say "exactly once".

### What may be said

The user says the contract does not stop them talking about the work, including how it was built. Never show Hypefury code, screenshots or customer data.

## Limits, so it never gets heavy

- Home page: under 500 KB on first load, everything included. Each machine under 60 KB.
- No 3D, video, sound or animation library.
- Nothing moves until the visitor scrolls to it or presses a button. Nothing runs off screen.
- One machine animates at a time.
- The text is complete without the animation. With reduced motion on, the machine is a still picture.
- Normal scrolling, always. The page never takes over the scrollbar.
- Check before launch: a simulated slow computer (6 times slower) and a real cheap phone.

If a feature breaks a limit, the feature goes.

## Still open

- CV: if the default CV in career-ops changes, run `npm run cv` and check the site text against it. It lists NestJS and Redis under Skills, which the site leaves out.
- Incoming mail works. Replying from the site address may need a separate email service.
