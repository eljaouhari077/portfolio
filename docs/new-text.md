# New site text

For review, 30 December 2026. Reviewed twice by Astra 6.3 and Gemini 4 Neon. Not on the site yet.

"Same" means the text on the site does not change. The headline, "Talk to me" and the page-not-found text are all the same.

## Top of the page

- **Navigation:** How I work with AI, Tools, Contact, CV
- **For screen readers:** "CV (PDF)", "Switch to dark theme", "Switch to light theme"
- **Search result text:** Senior full-stack engineer in Agadir, Morocco. Open to remote roles and freelance projects.

## Hypefury

A social media scheduling app with 100,000+ registered users and 10,000+ subscriptions. 2019 to 2026, senior engineer from 2023. Owned much of the architecture.

### The dashboard

Built core parts of the screens users worked in every day, such as one inbox for their tweets, messages and mentions, and the stats for each post. When a post was moved or published, open pages updated without a refresh.

**The hard part:** Live updates had to stay private. So an update only told each open page that something had changed. The page then asked for the new data, and the server checked who was asking.

1. **Plan:** Users wrote posts, saved drafts and placed them on a calendar.
2. **Measure:** For almost every network, a post's numbers were saved once a day for its first week, so users could see it grow.

**The choice:** Same. **Built with:** Same.

### Billing

Built the Stripe integration and the Paddle backend, both running at the same time. If a payment message came twice or too late, the customer still had the right plan.

**The hard part:** Messages from Stripe and Paddle could arrive in the wrong order. An old upgrade could show up after the customer had cancelled. The system saved the time of the last message it had used and ignored anything older, so the cancellation stayed.

1. **Pay:** The customer picked a plan and paid in the Stripe or Paddle checkout. Card details never reached Hypefury's servers.
2. **Confirm:** Stripe or Paddle sent a signed webhook. Without a valid signature, it was refused.
3. **Update:** The new plan was saved, and the page updated within a few seconds.

**Button:** Send the payment message twice. *The customer pays once, but the message arrives two times.*

- Pay
- Confirm: The signature is valid, so the message is accepted.
- Update: The new plan is saved.
- Confirm: The same message arrives again.
- Update: It saves the same plan again, so nothing changes for the customer.

**The choice:** Same. **Built with:** Same.

### Publishing

Same.

**The hard part:** A tweet in a thread could go out twice. Twitter accepted it, but the app failed before saving its ID, so the retry sent it again. The fix, in April 2025, was to remove the job as soon as Twitter confirmed the tweet.

- **Before:** Send the tweet, save its ID (fails here), remove the job. *The job was still in the queue, so the tweet went out again.*
- **After:** Send the tweet, remove the job, save its ID (fails here). *The job was gone, so the tweet was not sent again. The cost: the thread could stop partway.*

1. **Find:** Every minute, a job looked for posts that were due.
2. **Queue:** Each network had its own queue and its own worker.
3. **Publish:** The worker sent the post. A Twitter thread went out one tweet at a time.
4. **Retry:** Temporary errors were tried again. If a text post got no clear answer, the system checked the user's latest posts before sending it again. If the post itself was the problem, it stopped and the user saw why.

**Button:** Make a network fail. *A different problem: the network never says if the post went out.*

- Find
- Queue
- Publish (fails): No clear answer. Is the post online or not?
- Retry: The system looks at the user's latest posts. It is not there, so it is sent again.
- Publish: This time the network confirms it.

**The choice:** Same. **Built with:** Same.

### AI writing

Built an AI writing tool that used RAG to match the user's style: it found their closest past posts and gave them to the model as examples. Users picked GPT, Claude or Gemini, and approved every post before it went out.

**The hard part:** The model ignored the length, went off topic or sounded like AI. The prompt took many rounds to get right. Code still checked every draft against the network's limit, and the model had to shorten the ones that were too long.

1. **Index:** When users joined, their past posts were imported. Each one was turned into an embedding, a list of numbers that describes its meaning.
2. **Find:** For a new idea, the database returned the posts with the closest meaning.
3. **Write:** The model got those posts, with the topic, the tone and what to avoid. Users brought their own API key.
4. **Choose:** The user got several versions, then edited or scheduled one.

**The choice:** Same. **Built with:** Same.

### Integrations

Built most of the connections to X, LinkedIn, Instagram, Threads, Bluesky and TikTok: logging in, uploading and publishing. Logins renewed by themselves, and an interrupted upload continued where it had stopped.

**The hard part:** Same.

1. **Connect:** Users logged in to each network. When they first joined, their past posts were imported.
2. **Renew:** Some logins could not be renewed forever. A daily job found the ones about to expire for good and emailed those users.
3. **Upload:** Large files went straight from the browser to storage, in parts.
4. **Publish:** Each network got the post in a format it accepted.

**Button:** Let a login run out. *In a few days, this login will no longer renew by itself.*

- Connect
- Renew (fails): The daily job finds it and emails the user.
- Connect: The user logs in again.
- Renew
- Publish: The new login works, and posts keep going out.

**The choice:** Same. **Built with:** Same.

### Team access

Built draft approval for teams. Writers prepared posts, and only the account owner could approve them.

**The hard part:** Hiding a button does not stop anyone from sending the request by hand. So the server compared the user in the login token with the owner saved on the account. If they did not match, it refused.

1. **Invite:** Same.
2. **Decide:** The owner accepted a writer's draft, rejected it or asked for changes.
3. **Lock:** Once a draft was accepted, the writer could no longer edit it.

**Button:** Let the writer approve. *The writer skips the screen and sends the approval by hand.*

- Invite
- Decide (fails): Refused. This user is not the owner, so nothing changes.
- Decide: Now the owner accepts it.
- Lock: The writer can no longer edit the draft.

**The choice:** Same. **Built with:** Same.

### Keeping it running

Same.

**The hard part:** Users often found errors before the team did, and some never reported them. Sentry was added in 2026 for that reason. It saved a lot of back and forth with users.

1. **Notice:** Sentry showed an error when it happened, with what the user had done just before.
2. **Stop, Trace, Reproduce, Fix:** Same.

**Button:** Release a bug. *A release goes out with a bug that the tests did not catch.*

- Notice: Sentry reports the error, right after the release.
- Stop: The new release caused it, so it is rolled back.
- Trace
- Reproduce: The same post now fails on a test account too.
- Fix: The fix goes out with a new test, and the customer is told.

**The choice:** Same. **Built with:** Same.

## Seera

**The resume builder:** Built the editor in React and Next.js. Users dragged sections into order, saw the result in a live preview, and got a score that showed what to fix. Also built the PDF import, and the export to PDF and DOCX.

**The demo:**

- Hint: A small copy with a sample resume. Move the sections and fix what is underlined.
- After "Give details": Rebuilt the checkout, cutting it from five steps to two.
- For screen readers: {section} moved to position {place}.

## How I work with AI

I use Claude Code, Codex and Antigravity to write and review code. I make the decisions and check what could hurt a customer.

1. **Question the plan** (Me and AI): Before any code, an AI interviews me about the plan and looks for weak points. I decide, and we write it down.
   *On this site: it asked if the menu needed a "Work" link. The projects start right under the headline, so I dropped it.*
2. **Write the spec** (Me and AI): The spec says what the feature must do. Everything later is checked against it.
   *On this site: the home page must stay under 500 KB on first load.*
3. **Split and build** (Me and AI): The work is cut into small tickets. An agent builds one at a time and writes its tests, so each change stays easy to read.
   *On this site: I approved one drawing before the others were made.*
4. **Test and review** (AI): Playwright runs the same checks every time. Then different models review the work against the spec.
   *On this site: the tests also ran on Safari's engine, and models from two other companies reviewed the text.*
5. **Check the risky parts** (Me): I check retries, payments, permissions and private data by hand. When the same mistake comes back, I turn it into an automatic check.
   *On this site: I tried it on my own phone.*

## Pick a tool

- **TypeScript:** I used it from the screens to the workers that published.
- **Node.js:** It ran the workers that published, and the Paddle backend.
- **PostgreSQL:** It held posts, queues, plans, and the embeddings that found similar posts.
- **Vue and Nuxt:** I built screens with Vue 2, Vue 3 and Nuxt 3.
- **React and Next.js:** I built Seera's resume editor and its live preview with them.
- **Elasticsearch:** It stored each post's daily numbers and searched the text.
- **All the others:** Same.
