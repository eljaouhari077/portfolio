# Portfolio plan

Status: sample approved, 29 December 2026. The real site is not built. The current sample is `prototypes/clickable/sample.html`. Facts last checked against `~/career-ops` at 20:10.

## Idea

Each project is a small line-drawn machine. It works, visitors can break it, and it recovers. The machine shows the engineering instead of listing it.

- **For:** hiring managers first, on phone and PC. (Assumed, not yet confirmed.)
- **Style:** white page, black line drawing, one orange accent, bold sans type. Reference: `prototypes/round-10/3-one-line.png` and the clickable sample.
- **At launch:** Hypefury (large) and Seera (small). AI projects stay hidden until each is finished.
- **Languages:** English and French.
- **Stack:** Astro, one Markdown file per project with a `draft` switch. No blog.

## Pages

- **Home:** name, role, one sentence, CV and contact; the seven Hypefury parts on one line; how I work with AI; pick a tool; how I mentor; Seera; contact.
- **Detail pages:** one for each Hypefury part, with its own link. The "break it" buttons go here.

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
- **How I work with AI (its own home page section, asked for by the user):** five steps: question the plan, specify, split into small tickets, review by several models, check the risky parts by hand. Source: "Agentic Engineering Workflow" in `article-digest.md`. A still drawing, or one light animation.
- **Own AI projects (evals, MCP):** hidden until finished.

## What visitors can break

Five of the seven detail pages have a break button: Publishing, Integrations, Billing, Production and Team access. AI writing and The app just run. The steps and messages are in `prototypes/clickable/content.json` (`sim`). Seera has nothing to break.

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

- Final wording: the CV is being rewritten in `~/career-ops` (`output/cv-draft-payload.json`). Check the site text against it once it is final.
- Confirm the double-post fix before it is told as a story.
- Does Hypefury need to approve the text?
- Clean redraw of the machine parts for the real site.

## Home page topics (Astra and Gemini consulted, 29 December 2026)

Both gave the same top five: publishing, integrations, billing, production, technical direction.

- Machine parts: Publishing (with the PostgreSQL queue choice), Integrations, Billing, Production (with tests and releases), AI writing, Team access.
- Outside the machine: technical direction, how I work with AI, resume builder.
- Analytics and live updates went into a seventh part, The app. The second-product story is two sentences on the home page.
- Dropped: registered-user count.
- Both warned that the multi-agent workflow invites hard questions. The user wants the section, so it stays short: planning, tests and manual checks first.
- The words must work without touching the machine.
- Variants: `prototypes/round-10/`. The user chose number 3, the line, with more space.

## Layout (user feedback, 29 December 2026)

- The page was too full. The home page now shows one drawing, a name and one short sentence per part.
- Clicking a part opens its full story: steps, the hard part, the choice and its cost, my part. On the real site each one gets its own page and link.
- "How I work with AI" is its own section, a five-step workflow from start to finish, showing who does what.
- Clickable sample: `prototypes/clickable/sample.html`, text in `content.json`.
- The user found the background and skills tables too much like a CV. Background is gone (the CV covers it). Skills became "Pick a tool": choosing one lights up the parts that used it.
- Every detail page has a small simulation. An orange post moves through the steps. Five can be broken: publishing, integrations, billing, production and team access.
- The version before this change is `prototypes/clickable/sample-before-tools.html`.
- The user approved this direction ("yes this looks good", 29 December 2026). Added next: the Figtree font (open licence, `fonts/OFL.txt`) and moving drawings. Each drawing moves once when it comes into view, on mouse-over and when opened, then stops.
- Drawing pieces are cut in `drawings.py`. `sample-before-motion.html` is the version before the motion.
