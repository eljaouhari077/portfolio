# Brief: what should a senior engineer's portfolio home page focus on?

You are advising, not building. Do not edit files, browse the owner's folders or contact anyone. Everything you need is here. It is anonymous on purpose.

**Person:** senior full-stack engineer, 7 years at one social media scheduling SaaS (2019 to 2026, senior from 2023), plus a part-time frontend job on a resume builder (2020 to 2022). Laid off in a budget cut, now looking for a remote senior full-stack or backend role.
**Reader:** a hiring manager or recruiter, often on a phone, who may give the page under a minute. An engineer may read deeper and test each claim.
**Page:** white, black line drawings, one orange accent. The main job is drawn as a machine whose parts are areas of work. Simple, not overwhelming. The visitor can break it and watch it recover.

## Facts (all true; nothing else may be claimed)

1. **Second product.** The first was built around Twitter, on Firebase. They helped build a second where every network stands on its own, and chose PostgreSQL for it.
2. **Publishing.** Built the first version: cron, a queue and worker per network, 6 networks, thousands of posts a day. Suggested a queue inside Postgres instead of Redis (low load, one less service). Retries temporary errors, stops on permanent ones, checks unclear results before posting again. Fixed a bug that could post threads twice.
3. **Platform integrations** (their main theme). For most networks: login, token refresh, media upload, publishing, reading results. X, LinkedIn, Threads, Bluesky, Instagram (a teammate did its login), TikTok (login to publishing). Patched a login library to support Threads while its API was new and thinly documented.
4. **Billing.** First Stripe version, later first Paddle backend, side by side, 10,000+ subscriptions. Repeated or late webhooks do no harm. Teammates extended both and made most screens.
5. **AI writing.** Real RAG used by customers: finds the user's closest past posts (pgvector) and gives them to the model as examples. User picks GPT, Claude or Gemini. Quality judged by hand; no evals.
6. **AI-assisted engineering.** Challenge the plan, write a spec, split into small tickets, agents implement, several models review. Set up Playwright end-to-end tests plus an AI QA process: an agent opens the app, lists edge cases, tries them, another agent fixes, QA runs again. Risky parts checked by hand.
7. **Analytics.** Daily numbers per post for its first week, in Elasticsearch, with charts, filters and best posts.
8. **Production.** On call. Debugs from user ID to logs to a reproduced case, fix, test, then tells the customer. Stops the damage first, rolls back. Repaired customer data. Added Sentry with session replay so errors are seen before users report them.
9. **Releases.** Built the first CI/CD pipeline: failed tests block a release.
10. **Live updates.** Set up over WebSockets (hosted service).
11. **Team roles.** Owners, managers, ghostwriters; approval of drafts; permission checks. Caught in review that a user could edit another workspace's post.
12. **Technical direction** on a team of 5 to 6. Design records, code reviews, library choices. Mentored 3 developers: juniors brought their plan before a big feature, and they worked through it together.
13. **Users.** Talked to users directly and shaped features from it; worked with the founder on priorities.
14. **Resume builder.** React and Next.js: PDF import, live editor, drag and drop, CV checks, PDF and DOCX export, cover letters.

**Limits:** no measured results exist, so claim none. Never "exactly once", "alone" or "lead". No AI judge or evals. 100,000+ is registered users, not active ones.
**Small sample of 8 target job ads:** TypeScript, React, testing, performance 6; Node.js, CI/CD 5; PostgreSQL, architecture, scale, AI 4; AWS, Redis, REST, Next.js, code review 3; mentoring, Vue, queues 2.

## Answer, under 450 words, plain words

1. The 5 topics that matter most on the home page, ranked, one reason each.
2. What to merge, move to a detail page, or drop.
3. The best first sentence under the job title (max 20 words, only facts above).
4. The 6 or 7 machine parts, each with a caption of up to 12 words.
5. The one thing in these facts most likely to weaken the page or be challenged in an interview.

Be direct. Disagree with the brief where it is wrong.
