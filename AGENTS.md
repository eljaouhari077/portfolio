# Portfolio website

Personal portfolio for El Mahdi El Jaouhari, senior full-stack engineer. Read `PLAN.md` before any work: it holds the decisions, the facts and the limits.

## Where things stand (29 December 2026)

- The user approved the clickable sample: `prototypes/clickable/sample.html`. It is the reference for layout, text, style and motion.
- The real site is not built. The last question, still unanswered: may the real Astro site be built now? Wait for a yes.
- Proposed build: home page plus one page with its own link for each of the seven Hypefury parts. English first, then French after the user approves the English.

## Sample files, in `prototypes/clickable/`

- `content.json`: all part, AI and tool text. `template.html`: the page and the remaining text. `drawings.py`: cuts the drawings into moving pieces. `python3 build.py` rebuilds `sample.html`.
- `tests/`: `node tests/clicks.mjs <output folder>`, `node tests/speed.mjs`, `node tests/motion-frames.mjs <output folder>`. They use Playwright from `~/career-ops`.

## Rules

- Facts come from `~/career-ops` (`article-digest.md`, `interview-prep/my-stories.md`, `cv.md`). Read only. Check for changes before writing copy: the CV is still being rewritten.
- Never invent numbers or results. Never say "lead", "alone" or "exactly once". Say "first version of" for publishing and billing.
- No phone number or email on the site. No Hypefury code, screenshots or customer data.
- Do not send the user's name or project details to outside services. Mockups use "Your Name".
- Nothing goes online without the user's yes.
- Image generation has cost about $1.23 so far. Ask before making more.

## Still open

- CV button: waits for the final CV.
- Clean redraw of the drawings: the current ones are cut from mockups and rough up close.
- The user must confirm the fix for threads that posted twice before it is told as a story.
- Does Hypefury need to approve the text?
- TypeScript lights up only Publishing and Integrations. The user may name more.
- Test on a real cheap phone. Only a simulated slow one was tested.
- The user's own AI projects stay hidden until finished.
- Git: private GitHub repo `eljaouhari077/portfolio`. Site captures in `research/` are not in it.

## Agent skills

### Issue tracker

Issues and specs live in GitHub Issues on `eljaouhari077/portfolio`. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default labels, unchanged. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the root. See `docs/agents/domain.md`.
