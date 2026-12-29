# Concept test: the "six envelopes" portfolio (researched 2026-12-29)

Labels: **[R]** = research or measured data. **[O]** = one person's opinion or practitioner advice. **[D]** = official documentation or the author's own primary account. Inferences are kept separate.

## What is the verdict per element?

### Takeaway
Keep the stories, the retry demo and Astro. Change the six equal closed envelopes into two or three leading stories with the substance already visible, plus a compact list. Drop the airmail stripes and cream paper. No source tested this exact concept, so every verdict applies general evidence.

| Element | Verdict | Main reason | Confidence |
|---|---|---|---|
| Problem / decision / trade-off stories | **Keep**, add result and own role | Matches what 204 UX hiring people asked for (adjacent field) | Medium-high |
| Short intro first | **Keep**; must work alone | Attention is concentrated at the top | High |
| Six *equal* items | **Change** to 2-3 lead stories + short list for the rest | Advice clusters at 2-5 / 3-5; equal cards give no priority | Medium |
| Content closed inside envelopes | **Change**: show problem + decision + result openly; link to a full page | Hidden content can be missed; each opening costs effort | High that it is a risk; size of loss unknown |
| Envelope as the thing you click | **Drop** as a control; use plain headings and links | Metaphor adds nothing to learn; decoration can distract | Medium |
| Light postal look | **Change**: one or two small details at most, mainly inside the demo | Relevant there, decorative elsewhere | Medium |
| Cream paper + serif + warm accent | **Drop** | Named as an AI default by Anthropic and by commentators | High |
| Red/blue airmail stripes | **Drop** (taste, not proven AI cliche) | No evidence found that it is an AI tell; it is a stock stationery motif | Low |
| "Follow a letter, fail, retry" demo | **Keep, one only, small** | Best fit of theme and subject; must have a static equivalent | Medium |
| Second project | **Keep**, small | Within the recommended range | Medium |
| Future AI projects | **Keep the plan, show nothing until real** | Inference only | Low-medium |
| Full French mirror | **Change**: launch English; add French intro, CV and top stories if targeting French-language employers | No evidence that a mirror pays off; maintenance doubles | Low-medium |
| Astro + Markdown | **Keep** | Good fit; main cost is fast major versions | High |

### Cited Findings
- The evidence for each row is under the matching question below. The two strongest general findings are NN/g on hidden content ("may be missed altogether") — [NN/g, 2023-07-30](https://www.nngroup.com/articles/accordions-on-desktop/) — and 57% of viewing time spent above the fold [R] — [NN/g, 2018-04-15](https://www.nngroup.com/articles/scrolling-and-attention/).
- **The whole site may matter little.** In a 2021 survey of 60+ hiring managers and recruiters (300+ contacted), most would look at a personal site, but the author concluded that not having one "wouldn't matter much" [R, weak: self-selected, React-focused, and about candidates **without** professional experience] — [Profy.dev author on DEV, 2021](https://dev.to/profydev/this-survey-among-60-hiring-managers-reveals-don-t-waste-your-time-on-a-react-portfolio-website-17ge)

### Inferences
**Ways it could fail, most serious first**
1. The visitor reads the intro, sees six similar closed objects, opens none and leaves with six claims but no proof.
2. The theme is remembered instead of the engineer ("the envelope site").
3. It reads as AI-made: cream paper plus identical cards. That hurts more for someone about to present AI projects.
4. The demo resembles Sam Rose's existing retries essay and invites an unfavourable comparison.
5. Time goes into envelope animation and translation, not into evidence.
6. Six areas from one employer read as "did a bit of everything", with no clear reason to call.

**A cheap test before building:** show a plain phone version to 5 people who hire. Give them 60 seconds. Ask what this person is good at, and what they would ask in an interview. Compare open stories with closed envelopes.

### Gaps
- No study found of themed versus plain *engineering* portfolios, or of what hiring managers open on them.
- Popular "55 seconds per portfolio" type figures could not be traced to an original study. Do not cite them.

## When do themes and metaphors help recall, and when do they get in the way?

### Takeaway
A metaphor helps when it explains something unfamiliar. Used as decoration, it has no proven recall benefit and may distract. "Postal" explains message delivery and retries well; it does not explain billing, foundations or team work.

### Cited Findings
- NN/g separates skeuomorphism as a *functional learning aid* from skeuomorphism as a *visual trend* that used unnecessary real-world detail. It says the trend led to clutter, slower loading and sometimes unintuitive interactions, and felt outdated as novelty wore off [O, expert] — [NN/g, 2024-03-15](https://www.nngroup.com/articles/skeuomorphism/)
- Same article: Pizza Hut's "tilt your phone" pizza metaphor confused users, because the link between physical action and result was unclear — [NN/g](https://www.nngroup.com/articles/skeuomorphism/)
- A small lab study (about 20 people) of skeuomorphic versus flat design found no statistically clear winner for icon recognition, recall, time or errors. Raw recall leaned to skeuomorphic icons (90% v 70% for experienced users; 85% v 65% for novices), but do not present this as proven [R] — [MDPI, 2018](https://www.mdpi.com/2414-4088/2/2/31)
- In that study, most people found the skeuomorphic version prettier (13 v 7) but the flat version easier to use (18 v 2, first design pair). Flat also scored significantly higher on a usability questionnaire for one of the two sites [R] — [MDPI, 2018](https://www.mdpi.com/2414-4088/2/2/31)
- A meta-analysis of 58 studies with 7,500+ students found that interesting but irrelevant details lowered learning outcomes. The effect was worse beside informative diagrams or when constantly on screen, and weaker in digital formats than on paper. Relevant engaging detail can still help [R; students, not recruiters] — [Washington State University, 2020-03-19](https://news.wsu.edu/press-release/2020/03/19/seductive-details-inhibit-learning/)
- Real reaction to an extreme theme: Bruno Simon's drivable 3D portfolio got 777 points on Hacker News in December 2025. Comments ranged from praise to "very impressive as an art project, but terrible as an actual home page" and "if [a personal website] then unusable"; several reported freezes. One visitor thought it was cool, stayed about 30 seconds and moved on [O] — [HN thread, 2025-12](https://news.ycombinator.com/item?id=46206531)
- Counter-evidence: one person who hires said a personal site that was "a kinda-functioning OS" helped an applicant stand out [O, one person] — [HN comment, 2026-01-19](https://news.ycombinator.com/item?id=46686004)
- NN/g's portfolio advice: "Resist the urge to go overboard on a flashy template. Your content should be the main focus" [O, expert] — [NN/g, 2019-08-04](https://www.nngroup.com/articles/ux-design-portfolios/)

### Inferences
- The metaphor is honest for a publishing system: a post is sent, fails, is retried and is delivered. That supports using it *in the demo*.
- Applying it to all six areas stretches it. "Team" or "billing" in an envelope tells the reader nothing.
- A light postal look is far milder than Bruno Simon's site. The risk is mild distraction and lost space, not an unusable page.
- Novelty can win attention. The HN evidence shows admiration, not hiring results.

### Gaps
- No direct evidence on whether a light theme makes a candidate more memorable.

## Do readers open cards and accordions? Is six right? How do people scan on phones?

### Takeaway
Assume many visitors open nothing or one item. That is an inference: no reliable opening rate was found. Collapsed sections are useful as an overview on phones, but weaker on desktop, and the closed state must already carry the main proof. Six is not a proven number; most advice supports fewer lead stories.

### Cited Findings
**Against hiding**
- NN/g: valuable content under an accordion "may be missed altogether". If the heading is not descriptive and enticing, people are less likely to open it. Short content is often better shown directly [O, expert] — [NN/g, 2023-07-30](https://www.nngroup.com/articles/accordions-on-desktop/)
- Same source: opening means scroll, scan, decide, aim and wait. If people need several sections, show them all, even on a longer page. Auto-closing one section when another opens makes comparison harder — [NN/g](https://www.nngroup.com/articles/accordions-on-desktop/)

**For hiding, mainly on phones**
- NN/g calls accordions "one of the most useful design elements" on mobile, because they give an overview of the page. It warns that opening one can feel like a new page, so people press Back and leave. Long open panels are also tedious to close [O, expert, older] — [NN/g, 2015-05-31](https://www.nngroup.com/articles/mobile-accordions/)
- Accordions suit pages where people need only a few of the sections — [NN/g, 2023](https://www.nngroup.com/articles/accordions-on-desktop/)

**How people scan**
- Eye tracking of 120 people on desktop screens: 57% of viewing time above the fold, 74% in the first two screenfuls, 81% in the first three [R; desktop only, 2018] — [NN/g, 2018-04-15](https://www.nngroup.com/articles/scrolling-and-attention/)
- F-shaped scanning occurs on desktop *and* mobile. The first words of a line get more attention. People also scan only headings, skipping the text below. Clear headings and formatting reduce missed content [R + advice] — [NN/g, 2017, reviewed 2026-08-19](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)

**How many**
- NN/g recommends 3-5 detailed case studies, though it adds that the number is "not important per se" and that variety matters. It also says hiring managers very rarely read a whole portfolio word for word [R/O; survey of 204 UX hiring people, adjacent field] — [NN/g, 2019-08-04](https://www.nngroup.com/articles/ux-design-portfolios/)
- Josh Comeau recommends 2-5 projects: "a highlight reel", not an index [O; aimed at juniors] — [joshwcomeau.com](https://www.joshwcomeau.com/effective-portfolio/)

**Story content**
- Hiring people surveyed by NN/g asked for the problem, the candidate's role, constraints, what was left out and why, and real value for users and the organisation. NN/g's template also covers results and lessons — [NN/g, 2019](https://www.nngroup.com/articles/ux-design-portfolios/)

### Inferences
- "Problem, decision, trade-off" is right but lacks two things readers ask for: **result** and **my role**.
- "One strong sentence" per item is a claim. Put a concrete fact in it (scale, before/after, constraint).
- On a phone, six large envelopes likely take about three or more screens. The last ones then sit where attention is thin. Order matters; equality hides the best work.
- Suggested form: 2-3 lead stories with 3-4 visible lines each, linking to real pages with their own URLs. The remaining areas become one-line text links. Separate pages also make Back work normally and let the engineer send one relevant story with an application.
- Six is defensible only as a quick overview list, not as six equal demands for a click.

### Gaps
- No trustworthy percentage found for how many people open cards or accordions, and no phone-specific data for hiring managers.

## How are interactive system explanations received, and do they lead to jobs?

### Takeaway
Very good ones earn great attention, and Sam Rose's case links them to work. But that is survivorship evidence: these are long, excellent public essays, and his new role was *developer educator*, not senior full-stack engineer. One small demo is worth keeping as proof of skill, not as a traffic plan.

### Cited Findings
**Attention**
- Hacker News points [R, raw counts; not a hiring measure]: Ciechanowski's [Mechanical Watch, 2022-05-04: 4,298](https://news.ycombinator.com/item?id=31261533) and [Moon, 2024-12-17: 3,128](https://news.ycombinator.com/item?id=42443229). Sam Rose's [Memory Allocation, 2023-05-22: 1,360](https://news.ycombinator.com/item?id=36029087), [Load Balancing, 2023-04-16: 1,143](https://news.ycombinator.com/item?id=35588797) and [Big O, 2025-08-24: 691](https://news.ycombinator.com/item?id=45002182).
- Attention was not automatic: an earlier submission of Load Balancing (2023-04-10) got [6 points](https://news.ycombinator.com/item?id=35513839).

**Jobs**
- Sam Rose says he had blogged since 2011, then Load Balancing spread after a Josh Comeau retweet. It led him toward teaching and freelance writing. In July 2025 ngrok contacted him with "What if you worked at ngrok?", and he started there as a Developer Educator. He writes that without Load Balancing the last few years could not have gone as they did [D, self-reported] — [samwho.dev, 2025-12-23](https://samwho.dev/2025/)
- His homepage now refers to "my time as a developer educator at ngrok", in the past tense — [samwho.dev, read 2026-12-29](https://samwho.dev/)
- Another route: Ben Hoyt says a personal *project* on his site (GoAWK) interested Canonical's CTO and led to an interview and job [O, self-reported] — [HN comment, 2021-07-23](https://news.ycombinator.com/item?id=27927112)

**Cost and competition**
- Sam Rose says each essay takes one to three months — [samwho.dev](https://samwho.dev/)
- He has already published an interactive study of request retries, with animated clients, servers and failing requests, for Encore — [Encore, 2023-10-10](https://encore.dev/blog/retries). It got [251 HN points](https://news.ycombinator.com/item?id=38392540).

**Does interaction help readers?**
- Distill's review says interactive articles can help engagement, recall and learning, but also that there is "limited empirical evaluation". It reports the New York Times statement that only a fraction of readers interact with non-static content. It adds that other research found many readers, including on phones, interested when interactivity is core to the message [R, review] — [Distill, 2020](https://distill.pub/2020/communicating-with-interactive-articles/)
- The same review calls accessibility an "open challenge", and notes extra bandwidth needs and the risk of breakage as web technology changes — [Distill, 2020](https://distill.pub/2020/communicating-with-interactive-articles/)

**Keeping it light and accessible**
- Astro strips client-side JavaScript from UI components by default. An interactive component can be loaded only when it scrolls into view (`client:visible`) [D] — [Astro docs](https://docs.astro.build/en/concepts/islands/)
- WCAG 2.2.2: moving content that starts automatically, lasts over five seconds and appears beside other content needs a way to pause, stop or hide it (unless essential) [D] — [W3C](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)

### Inferences
- Make it differ from the Encore essay. Do not explain retries in general. Show one real problem from social publishing, such as "the platform timed out; did the post go out or not?", and how double posting is avoided. **Check with the engineer that this really happened.**
- Build it as a step-by-step state view: Send, Make it fail, Retry. Use real buttons, status text, no autoplay and a reduced-motion version. Include a static picture or numbered list that makes the same point with no clicks.
- Put the lesson in the heading, since many readers will not interact.
- Build it last, after the stories read well. Label it a simplified model and use no employer-confidential detail.

### Gaps
- No evidence found of a senior product engineer hired because of one portfolio demo.
- No specific job claim could be verified for Ciechanowski or Josh Comeau.

## Are airmail envelopes and cream paper an AI-design cliche?

### Takeaway
Cream paper: yes, clearly by late 2026, especially with a serif and a warm accent. Identical rounded cards: also yes. Red/blue airmail stripes: not found as an AI tell, only as a common stationery motif.

### Cited Findings
- Anthropic's own frontend-design skill (updated 2026-09-03) lists AI default traits. First: "a warm cream background (near #F4F1EA) with a high-contrast serif display and a terracotta or warm-clay accent". It also lists "content chopped into identical rounded cards", all-caps labels above every heading, hairline newspaper layouts and "→" added to links [D] — [Anthropic skill file](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)
- The skill adds that these traits are legitimate for some briefs; the problem is using them as defaults — [same file](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)
- Jim Nielsen associates "beige/cream colors, orange accents, and serif typefaces" with AI [O] — [The AI Aesthetic, 2026-07-29](https://blog.jim-nielsen.com/2026/ai-aesthetic/); the post got [378 HN points](https://news.ycombinator.com/item?id=49117099)
- HN reactions: one person liked the cream-serif-orange look "until I saw it on every other vibe-coded website" [O] — [comment, 2026-07](https://news.ycombinator.com/item?id=49118554). Contradicting views: a designer says the look predates AI models — [comment](https://news.ycombinator.com/item?id=49119123); another user denies any link — [comment](https://news.ycombinator.com/item?id=49122359)
- An obviously AI-made look can cost trust: one commenter called it "an immediate turn off" on a founder's site [O, one person] — [HN, 2026-06-16](https://news.ycombinator.com/item?id=48549181)
- Airmail borders appear in ordinary digital stationery such as [save-the-date templates](https://text-my-wedding.com/digital-save-the-dates/air-mail) (seen in search results only, page not opened).

### Inferences
- "Not found" is not "safe". Searches (web and HN comments) are a weak way to detect a visual cliche. Stripes are at least a predictable choice.
- Envelopes on cream paper as six matching cards would combine two listed traits. A white or cool background, a sans-serif face and unequal story layouts avoid both.
- If one postal detail stays, a postmark-style status in the demo (sent / failed / delivered) carries meaning. Stripes do not.

### Gaps
- No systematic study or gallery survey found on postal themes in AI-made sites.

## Is a full French mirror worth it for France and remote hiring?

### Takeaway
Unproven. English serves remote and international employers; French may help with French-language employers. Start with English and a small, complete French version. Mirror everything only if the job search is mainly in France.

### Cited Findings
- About 10% of *all* job ads in France require English, according to a site quoting France Travail [second-hand; all jobs, not tech] — [englishcoach.fr, citing data checked 2026-11-24](https://englishcoach.fr/anglais-offres-emploi-chiffres/)
- Figures for managers and professionals ("cadres") found in search ranged from 72% to 89%, on secondary sites that could not be traced to original studies. **Do not cite as fact.**
- Some French tech employers want both: a search result for Welcome to the Jungle's senior frontend role showed a request for strong French and English (snippet only; posting may be closed) — [Station F job board](https://jobs.stationf.co/companies/wttj/jobs/senior-frontend-developer-react_paris)
- Google says localised versions count as duplicates only if the main content is left untranslated. It supports `hreflang` links between versions [D] — [Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions)
- Astro has built-in language routing, and can show fallback content from another language where a page is not translated [D] — [Astro i18n docs](https://docs.astro.build/en/guides/internationalization/)

### Inferences
- The technical cost is low. The real cost is writing: every story, label, demo message and later AI project twice, with both kept accurate.
- Well-written French *and* English is itself proof of working in both languages. Unreviewed machine translation would prove the reverse.
- Good middle ground: French intro, CV and the 2-3 lead stories. Label anything English-only clearly; do not silently show English on a French URL.
- Use a visible EN / FR link to the same page. Do not force a language by location.

### Gaps
- No data found on whether French recruiters prefer French portfolios, or on callback rates by site language.
- The answer depends on one unknown: the share of target employers that hire in French. Ask the engineer.

## Does anything make Astro a poor choice in late 2026?

### Takeaway
No. It fits a small, static, bilingual Markdown site with one interactive part. The real drawback is upgrade pace: two major versions in 2026.

### Cited Findings
- Current release found: Astro 7.5, 2026-12-10 [D] — [Astro blog](https://astro.build/blog/)
- Astro 6 shipped on 2026-03-10 and requires Node 22 or later [D] — [Astro 6](https://astro.build/blog/astro-6/). Astro 7.0 was [on HN by 2026-06-22](https://news.ycombinator.com/item?id=48633565), about three months later.
- Astro 7 moved to Vite 8 and a stricter Rust compiler. Unclosed tags now cause errors and invalid HTML is no longer corrected. The guide also says many projects may need no changes [D] — [v7 upgrade guide](https://docs.astro.build/en/guides/upgrade-to/v7/)
- User complaints on the Astro 7 launch: upgrade fatigue ("I just recently updated my website to Astro 6 and now... there's Astro 7") and a new Markdown pipeline that does not work with existing rehype plugins, though a compatibility route exists. Others praised how simple static sites are with it [O] — [HN thread, 2026-07](https://news.ycombinator.com/item?id=48821653)
- Cloudflare acquired the company behind Astro in January 2026 — [Business Wire, 2026-01-16](https://secure.businesswire.com/news/home/20260116386991/en/Cloudflare-Acquires-Astro-to-Accelerate-the-Future-of-High-Performance-Web-Development). Astro says it stays MIT-licensed, platform-agnostic and openly governed [D, a promise by an interested party] — [Astro](https://astro.build/blog/joining-cloudflare/)

### Inferences
- Static output keeps working without upgrades, so version churn is an inconvenience, not a risk to the live site. Pin versions, use few plugins and upgrade about once a year.
- Plain Markdown content keeps a later move cheap.
- Eleventy or Hugo would also work, but from general knowledge (not researched here) offer no clear gain once an interactive component is needed. Next.js would be more than this site needs. For hiring managers the framework choice is probably invisible.

### Gaps
- No side-by-side test of Astro, Eleventy, Hugo and Next.js was run or found for this exact case.
