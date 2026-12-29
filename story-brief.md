> **Out of date (29 December 2026).** Most of these questions are now answered in `~/career-ops/interview-prep/my-stories.md`. Kept for reference only. Do not use the billing or Stripe wording below.

# Brief: turn my Hypefury work into senior-level stories

Interview me, one story at a time, one or two questions at a time. Use short sentences and plain words. The stories go on my portfolio, which hiring managers will read in under a minute.

Start from `~/career-ops/article-digest.md` and `~/Work/me/codex-job-hunt/reference/Hypefury_Contribution_Inventory.md`. They hold the facts, the limits on what I can claim, and conflicts to settle with me.

## Stories, in order

1. Publishing: threads that could post twice after a failed save
2. Billing: the first Paddle backend, and moving Stripe customers gradually
3. Team: architecture decisions, reviews, mentoring 3 developers
4. Production: on call, alerts, repairing customer data
5. Platform changes: LinkedIn, X and Instagram API changes
6. Foundations: choosing PostgreSQL, first CI/CD pipeline, end-to-end tests

The first three get full stories. The last three need one strong sentence each.

## What to get out of me for each story

- **Stakes:** who was hurt, and what would have happened if nobody acted?
- **My role:** what did I decide, and what did others do?
- **Constraint:** what made the easy answer wrong?
- **Rejected option:** what else did we consider, and why not that?
- **Decision and cost:** what did I choose, and what did we give up?
- **Result:** what changed? If nobody measured it, say so.
- **Influence:** did it change how the team worked, or a later decision?
- **Hindsight:** what would I do differently?

## Rules

- Seniority comes from judgment, scope and influence. Do not add bigger words.
- Never invent numbers, incidents or outcomes. If I do not remember, leave it out.
- Settle these with me before writing:
  - Publishing: was the double-post fix commit c4588c67 (remove the job once Twitter confirms, then save the ID)? Never claim "exactly once".
  - Billing: I wrote the first Paddle backend, and teammates wrote most of the UI and later changes. What exactly was my design?
- No Hypefury code, screenshots or customer data. Ask me whether Hypefury needs to approve the stories.

## Output

For each full story: a headline of up to 12 words, a home page version of up to 60 words, and a full version of up to 300 words. English first. Write the French once I approve the English.
