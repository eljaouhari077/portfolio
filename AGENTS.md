# Portfolio website

Personal portfolio for El Mahdi El Jaouhari, senior full-stack engineer. Read `PLAN.md` before any work: it holds the decisions, the facts and the limits.

## Where things stand (30 December 2026)

- The plan is agreed. Build step 2 (home page in English) is built and approved. The drawings are redrawn. Steps 3 and 4 (the seven stories, opening in place on the home page) are built and approved. Step 5 (link preview image and final checks) is built and the image is approved. The phone test passed. The user reviewed all the English text and approved the Seera demo (29 December 2026). The user confirmed receipt of the test email and approved launch on 30 December 2026.
- "Revisions agreed on 30 December 2026" in `PLAN.md` are built, approved and online (user, 30 December 2026). Only User interface, Publishing and AI writing have a story, and they come first on the page: seven was too many. The stories play by themselves, like short films, and can also be touched. Five Hypefury drawings were redrawn, each picked by the user from five. French is off the plan.
- Work step by step and show the user each result. Do not build it all at once.
- The user approved the clickable sample: `prototypes/clickable/sample.html`. It is the reference for style and motion. Page order and home page content changed since: follow `PLAN.md`.
- Launched on 30 December 2026 at `https://eljaouhari.dev` (Cloudflare Pages project `eljaouhari`). Every push to `main` is tested, then published by `.github/workflows/deploy.yml`, about three minutes later. A failed test stops it.

## The site

- Text: `src/copy/en.ts` and `src/content/projects/en/*.md` (`draft: true` hides a project). Contact links: `src/site.ts`.
- Stories: one file per part in `src/content/stories/en/`, named after the part's drawing. The button appears once the file exists. `src/scripts/stories.ts` opens them and scrolls them into view (user, 30 December 2026).
- Played stories (revision 5): User interface and Publishing play by themselves, and the visitor can take over a step. `src/components/stories/StoryFrame.astro` and `src/scripts/played-story.ts` are the shared frame: the line of steps that fills, the caption, Pause, waiting while off screen or while the visitor chooses, and going on about a second after the last touch. `app-story.ts` and `station-story.ts` hold what can be touched in each. `StoryScreen.astro` is the picture of one step, or of several. The styles and all movement of both are in `src/styles/stories.css`. The pictures are in `AppStory.astro` and `StationStory.astro`, the texts in `app.md` and `publishing.md`.
- For the next story: pass `seconds` per step to `StoryFrame`, and call `playStory(root, { reset })` in its own script. `reset` puts the example back. Mark what can be touched with `data-touch` and call the returned `touch()` after each change. The root then has `data-touched`: use it to turn off the animations that lead up to what the visitor changed. With reduced motion the root has `data-still`. Style the finished picture of each step, and let CSS animations lead up to it (`[data-now]` on the screen, `data-step` on the frame): reduced motion then works without extra work. Do not use one keyframe name on the same element in two steps in a row: the second would not play. Let a caption be read for about a second before its movement starts. Mark one thing per screen with `data-travels` if it should move between screens. Only what can be touched may look pressable. Its content needs its own shape in `src/content.config.ts`, and `Story.astro` picks the component. `text` in each step shows only without JavaScript.
- On phones the week in the User interface story has one row per day, not one column (user, 30 December 2026: the columns were too narrow).
- AI writing: `AiStory.astro`, with its own `src/styles/ai-story.css` and `src/scripts/ai-story.ts`, which measures where the phrases fly. In `ai.md`, `{words}` are the baker's own phrases and `[words]` get cut. The cut must be long enough to push the last phrase out of the frame: `tests/ai-story.spec.ts` checks it. All posts are samples. The visitor can pick one of three ideas.
- Visitor stats: `src/scripts/stats.ts` sends visits and actions to Umami Cloud, only on `eljaouhari.dev`, each action once per page load. The website ID is `umami` in `src/site.ts`. Keep `location.search` when changing the address, or Umami counts a second page view.
- Set `TEST_PORT` to run the tests in two worktrees at once.
- `facts` in a project file is the row under its summary. Hypefury was remote contract work for a US company from 2019 to 2026; not confirmed for Seera (user, 30 December 2026).
- For AI readers and search engines: each project has a hidden heading, all tool texts are in the HTML, and `public/` has `robots.txt` and `sitemap.xml`. Nothing needs switching on in Cloudflare.
- The Seera demo: `src/components/ResumeDemo.astro`, `src/scripts/resume.ts`, text in `resumeDemo` in `src/copy/en.ts`. `demo: true` in the project file shows it.
- `npm run dev`, `npm run check` (types), `npm test` (builds, then runs Playwright on the built site).
- `npm run preview-image` redraws `public/preview.png`, the link preview. Run it after changing its text in `src/copy/en.ts` or the app drawing.
- `npm run cv` rebuilds the public CV in `public/` from the default CV in `~/career-ops/output/`, with the site email, no phone number and no city: the site and its CV say Morocco only (user, 30 December 2026).
- `src/components/Tracks.astro` draws the tickets in "How I work with AI", across on computers and down on phones. `src/scripts/tracks.ts` moves them. One Pause button in `AiSteps.astro` serves both: a paused drawing stays paused until Play, and lets the other drawings move.
- `src/components/House.astro` draws "Regular upkeep", one job per floor. Each floor waits in its first frame (`data-waits`) until `src/scripts/machines.ts` plays it, and never moves together with the tickets.
- `src/components/Curve.astro` draws the line between two parts and the thing each part passes on. `src/scripts/curves.ts` moves it by itself when the line comes into view, not with the scroll. A new drawing needs an entry in both (user, 30 December 2026).
- Main colour: always orange. The colour picker was taken out (user, 30 December 2026).
- Dark theme: every colour is named in `src/styles/global.css`, with its light and dark value. Use those names in drawings too, never a fixed colour. `src/components/ThemeButton.astro` switches and `src/scripts/theme.ts` remembers the choice. The page is deep navy with cream outlines, and the main colour is for fills, buttons and underlines. Orange shapes in drawings have the cream outline too; only lines drawn on the orange are navy. Never use near-black with orange: the user rejected it (30 December 2026).
- Phones (narrower than 640 px) have a roomy layout of their own, version C, picked by the user from four on 30 December 2026: a Menu button (`Menu.astro`, `src/scripts/menu.ts`), large drawings with the `short` text of the project file, and one large drawing in "Pick a tool". The user found one part per full screen too empty: a part takes only the height it needs. The steps, the house floors and the parts each have a `short` text for phones. "Pick a tool" starts with six tools there, the rest behind a button. Larger screens show `text`. Change both texts together.
- `src/scripts/machines.ts` runs the drawings: one at a time, only on screen. A moving piece needs a CSS animation under `.go` in `src/styles/drawings.css`.

## Sample files, in `prototypes/clickable/`

- `content.json`: all part, AI and tool text. `template.html`: the page and the remaining text. `drawings.py`: cuts the drawings into moving pieces. `python3 build.py` rebuilds `sample.html`.
- `tests/`: `node tests/clicks.mjs <output folder>`, `node tests/speed.mjs`, `node tests/motion-frames.mjs <output folder>`. They use Playwright from `~/career-ops`.

## Rules

- Facts come from `~/career-ops` (`article-digest.md`, `interview-prep/my-stories.md`, `cv.md`). Read only. Check for changes before writing copy.
- Never invent numbers or results. Never say "lead", "alone" or "exactly once". Say "built", as the CV does, and never "first version" (user, 29 December 2026).
- The only email on the site is `elmahdi@eljaouhari.dev`. Never show the user's phone number or private email, including in the CV copy. No Hypefury code, screenshots or customer data.
- Do not send the user's name or project details to outside services. Mockups use "Your Name".
- No comments in the code (user, 30 December 2026). The two `email_off` tags in `EmailLink.astro` stay: they stop Cloudflare from hiding the email address.
- Run all new site text through the `humanizer` skill before showing it (user, 29 December 2026).
- Avoid layouts common on AI-made sites, such as headline, subtext and two buttons.
- Nothing goes online without the user's yes. A push to `main` goes online, so put new work on a separate branch, show it to the user, and merge it only after their yes (user, 30 December 2026).
- Image generation had cost about $1.23 before the four phone layouts of 30 December 2026. Ask before making more.

## Still open

See "Still open" in `PLAN.md`.

## Git

Public GitHub repo `eljaouhari077/portfolio` (since 30 December 2026): never commit anything private. Site captures in `research/` are not in it.

## Agent skills

### Issue tracker

Issues and specs live in GitHub Issues on `eljaouhari077/portfolio`. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default labels, unchanged. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the root. See `docs/agents/domain.md`.
