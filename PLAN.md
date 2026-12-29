# Portfolio plan

Status: plan agreed with the user, 29 December 2026. Step 2 (home page in English) is built and waits for the user's review. Nothing is online.

Where this file and the sample (`prototypes/clickable/sample.html`) differ, this file wins. The sample stays the reference for style, motion and part-page layout.

## Idea

Each part of Hypefury is a small line-drawn machine. The site shows the engineering instead of listing it.

- **For:** hiring managers for remote senior full-stack roles first, freelance clients second.
- **Style:** white page, black line drawing, one orange accent, bold sans type (Figtree).
- **At launch:** Hypefury (large) and Seera (small). The user's own AI projects stay hidden until finished, then join as new cards.
- **Languages:** English and French launch together. The user approves the English, then the French is written and the user checks it.

## Stack

- Astro and Tailwind. One small plain CSS file for the drawing animations, a little TypeScript for the buttons. No React, Vue or animation library.
- Projects are Markdown files with a `draft` switch. No blog.
- Hosting: Cloudflare free plan, at `eljaouhari.dev` (the user owns it, already in Cloudflare).
- Visitor stats: Cloudflare's, without cookies.
- Link preview image: one of the redrawn machines, with name and role.

## Pages

**Home**, in this order:

1. Intro: name, role, headline, availability, and email, as one block of large text with the email inside the sentence. The link down to the AI section sits in the header. No subtext, no buttons: the user found the first version cluttered and the headline, subtext and two buttons layout typical of AI-made sites (29 December 2026).
2. Project cards: Hypefury large, with one drawing that moves briefly, a few lines including one on mentoring, and a link to its page. Seera small, all its text on the card, no page of its own.
3. How I work with AI (five steps).
4. Pick a tool: choosing one lights up the parts that used it.
5. Contact: email, LinkedIn, GitHub. CV button once the CV is final.

**Hypefury page** (`/hypefury`): short intro, the seven parts, then mentoring and technical decisions.

**Seven part pages** (such as `/hypefury/publishing`), each linking to the next: Publishing, Integrations, Billing, Production, AI writing, Team access, The app.

Also a "page not found" page. French pages sit under `/fr/`, each with its own link. English is the default, with a clear "Français" link at the top.

### Draft wording for the intro

- Headline: "I build web products from the database to the screen, and keep them running."
- The list of Hypefury parts moved to the Hypefury card.
- Availability (approved): "Open to remote senior full-stack roles. Also available for freelance projects."
- AI link in the header: "How I work with AI".

### Decided, with reasons

- The site must not revolve around publishing. "Thousands of posts a day" belongs on the Publishing page, not in the headline.
- No game on the home page for now. The break buttons stay on the part pages.
- Projects come before the AI section: proof first. Revisit if the user mainly applies for AI-focused jobs.

## Drawings

Redraw all of them as clean vector lines, traced from the approved images, with the same look. No new image generation. Animations are short and fast: each plays when it appears, on mouse-over and when its page opens, then stops. The user approves one drawing before the rest are made. The small drawings in "Pick a tool" play only on mouse-over: eight in a row would be too much.

## Build steps

Commit and push after each step. The user looks after steps 2, 3, 4 and 5.

1. Save the plan. Done.
2. Home page in English, with one new drawing. Built, waiting for review. The new drawing is the conveyor (`src/components/drawings/Publishing.astro`). The others are still the sample's images, in `src/assets/sample/`. The Hypefury link shows the "page not found" page until step 3.
3. Hypefury page and the Publishing page.
4. The other six part pages and their drawings.
5. French, once all the English is approved.
6. Link preview image. Final checks: speed, phones, keyboard, links, a real cheap phone, a test email.
7. Launch on Cloudflare, only after the user's yes.

## Hypefury facts, from `~/career-ops` (29 December 2026)

- 2019 to 2026, senior from 2023. The job has ended, so use the past tense.
- Two products. In the second, every network stands on its own.
- Seven parts: Publishing, Integrations, Billing, Production, AI writing, Team access, The app (editor, inbox, analytics, live updates).
- Express and PostgreSQL belong to the Paddle backend only, not the first Stripe version. Vue 3 and Nuxt 3 came with the second product, from 2024.
- Billing: first versions of Stripe and Paddle (both confirmed by the user, 29 December 2026), running side by side. Active Stripe customers stayed on Stripe, and the Paddle team moved them later. Never say this work migrated them.
- Say "first version of": teammates extended publishing and billing.

## AI

- **AI writing (Hypefury part, real RAG, used by customers):** old posts go in, the closest ones light up, a new draft comes out. It runs, it does not break.
- Story: embeddings of the user's past posts in Postgres (pgvector); the closest ones go to the model as examples; the user picks GPT, Claude or Gemini with their own key; several versions; code checks the length; the user approves before anything goes out.
- Limits: say "I built it", never "alone". Quality was judged by hand, so claim no evals and no AI judge. No usage numbers.
- **How I work with AI (its own home page section, asked for by the user):** five steps: question the plan, specify, split into small tickets, review by several models, check the risky parts by hand. Source: "Agentic Engineering Workflow" in `article-digest.md`. One small drawing per step, as in the sample.
- **Own AI projects (evals, MCP):** hidden until finished.

### The double-post fix (confirmed by the user, 29 December 2026)

This is "the hard part" on the Publishing page. Twitter accepted a tweet, but the app failed before saving its ID, so the retry sent it again. In April 2025 the user changed the order: remove the job once Twitter confirms, then save the ID. State the cost: a thread can stop partway instead of posting twice. Never say "exactly once".

### What may be said

The user says the contract does not stop them talking about the work, including how it was built. Never show Hypefury code, screenshots or customer data.

## What visitors can break

Five of the seven part pages have a break button: Publishing, Integrations, Billing, Production and Team access. AI writing and The app just run. The steps and messages are in `prototypes/clickable/content.json` (`sim`).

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

- CV: the user will send it when it is done. Its web copy shows the site email and no phone number. Until then the button stays hidden. Check the site text against the final CV.
- The user has to send a test email to the site address and check that it arrives. Replying from that address may need a separate email service.
- TypeScript lights up only Publishing and Integrations in "Pick a tool". The user may name more.
- Test on a real cheap phone. Only a simulated slow one was tested.
