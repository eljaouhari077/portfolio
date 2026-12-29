# Presenting senior/staff engineering work done inside one private company

All pages were read on 2026-12-29 unless stated. "Undated" means no date was found on the page. Source quality is mixed: ladders, StaffEng and Julia Evans are strong; portfolio-advice pages are opinion, and several sell career products. No hiring data was found.

## 1. What signals senior or staff level?

### Takeaway
Level shows through the size and vagueness of the problem, the decisions you personally drove, how far the effect spread beyond your own code, and what you did when things broke. Tool lists do not show it. Senior is roughly "owns a team's goals and its production systems"; staff is roughly "multi-team, multi-year, sets direction".

### Cited Findings
**Published ladder (Dropbox; pages undated)**
- Dropbox's ladder page for IC4, the level below Staff: "I own and deliver semi-annual/annual goals for my team" and identifies solutions to "ambiguous, open-ended problems that require tough prioritization" — [Dropbox IC4](https://dropbox.github.io/dbx-career-framework/ic4_software_engineer.html)
- Incidents and operations are explicit IC4 expectations: respond with urgency to SEVs, "owning resolution within my sphere of responsibility", eliminate toil, "unafraid of declaring a SEV when needed", create/update playbooks — [Dropbox IC4](https://dropbox.github.io/dbx-career-framework/ic4_software_engineer.html)
- IC4 mentoring: "I actively level up less-experienced members of my team" — [Dropbox IC4](https://dropbox.github.io/dbx-career-framework/ic4_software_engineer.html)
- IC5 Staff: "I set the multi-year, multi-team technical strategy and deliver it through direct implementation or broad technical leadership"; "I identify and execute on opportunities that have area/group-wide impact" — [Dropbox IC5 Staff](https://dropbox.github.io/dbx-career-framework/ic5_staff_software_engineer.html)
- IC5 raises design, mentoring and strategy, but says code fluency expectations "do not go beyond L4" — [Dropbox IC5 Staff](https://dropbox.github.io/dbx-career-framework/ic5_staff_software_engineer.html)
- GitLab says a staff engineer generally operates at team-level scope, as technical leader for one or more of the team's domains (read in a search excerpt only, page not opened) — [GitLab, 2020-02-18](https://about.gitlab.com/blog/staff-level-engineering-at-gitlab). So "staff" means different scope at different firms.

**StaffEng (Will Larson; guides undated)**
- Typical staff project: complex and ambiguous; "numerous and divided stakeholders"; a "named bet where failure matters". He also says many people reach Staff-plus without completing such a project — [Staff projects](https://staffeng.com/guides/staff-projects/)
- Promotion-packet prompts are a ready content checklist: what did you do; impact against a goal; what made it complex ("keep it very short and then link out"); how you improved the organisation; "Who have you mentored and through what accomplishments?"; "What glue work do you do" and its impact — [Promotion packets](https://staffeng.com/guides/promo-packets/)
- Tech Lead is the most common staff archetype: scoping complex tasks, coordinating, unblocking, holding cross-team context — [Staff archetypes](https://staffeng.com/guides/staff-archetypes/)

**Interview guidance**
- For senior and above, "most impactful project" is often a hidden scope-and-ownership question. Results should tie to observable evidence, not launch or sentiment. Common mistakes: a famous project where your part is unclear, and overstating your role — [Hello Interview](https://www.hellointerview.com/community/questions/impactful-project/cm6jwzhtl00vlui4bkj7k4lcd) (undated; its newest interview report is Oct 2026)
- Scope details do the work: "coordinating across 12 engineers in 4 time zones" signals scope. Telling every story from one angle (only technical) misses people, risk, change and stakeholder work — [Tech Interview Handbook](https://www.techinterviewhandbook.org/behavioral-interview-senior-candidates/) (undated)

### Inferences
- A backend/full-stack engineer with 7 years in one place should show evidence for five things: scope, a contested decision, production ownership, influence on others, and staying long enough to see the consequences.
- Long tenure is an asset if used: "I built it, ran it, then changed it when it stopped fitting" is a story short-tenure people cannot tell.
- Do not claim "staff-level" scope the work does not show. State the real title and let scope speak.

### Gaps
- No relevant Pragmatic Engineer article was found in one targeted search. It was not read, and nothing here should be attributed to it.
- progression.fyi was not opened; only Dropbox was read directly. The GitLab staff matrix page did not yield its competencies.

## 2. How should seven years at one company be grouped?

### Takeaway
Recommended: a one-line role/tenure strip for the timeline, then work grouped by theme, with 3 deep case studies inside those themes. Pure timeline undersells growth in scope; a flat project grid hides that it was one long, compounding body of work.

### Cited Findings
- **By theme:** Julia Evans writes a section per focus area ("security") and lists the work under it. She says this is "especially good" for fuzzy work where the individual actions are small and "there isn't a big shiny ship" — [Brag documents, 2019-06-28](https://jvns.ca/blog/brag-documents/)
- **Company → theme (best structural match found):** James Long's page gives Stripe, Staff Engineer, 2020–2025 a 4-sentence summary, then "More information" with four named areas: "Shaping the frontend vision", "Components, views, and CSS engine", "The layering system", "AI Assistant" — [jlongster.com/work, archived 2026-08-14](https://web.archive.org/web/20260814154254/https://jlongster.com/work). The live page returned 404 on 2026-12-29.
- **By project/case study:** a Staff engineer lists 4 numbered case studies, each tagged with employer and title (PayPal/Venmo ×2, VMware, Hyve) — [sombra721/engineering-portfolio](https://github.com/sombra721/engineering-portfolio) (repo created 2026-12-01)
- **By role/timeline:** Mark Janzer gives one paragraph per employer. Monograph 2019–2023: "helping grow the company from zero to $5M ARR… scaled the eng team from 1 to 25" — [markjanzer.com](https://markjanzer.com/about.html)
- **By timeline of assignments, clients unnamed:** Gobinda Nandi lists 12 entries by date, role, project type and country — [inandi.github.io](https://inandi.github.io/portfolio/experience.html)
- **By capability:** Mafabi Hussein lists 7 capabilities, each with a "Verified Evidence" line — [mhussein.vercel.app](https://mhussein.vercel.app/engineering)

| Grouping | Strong at | Weak at |
|---|---|---|
| Theme under one employer (Long) | Depth, sustained ownership, fuzzy work | Needs clear names; dates can blur |
| Case study (sombra721) | Decisions and trade-offs | Loses career arc and mentoring |
| Role/timeline (Janzer) | Fast scan, growth in one line | No proof of judgment |
| Dated list (Nandi) | Completeness | Reads as a CV; many equal items |
| Capability (Hussein) | Mapping to a job spec | Long, abstract, repeats itself |

(Table verdicts are this researcher's judgment.)

### Inferences
- Name themes after problems, not technologies: "Keeping payments correct", not "Node.js".
- Put a small scope progression in the role strip, e.g. "2019 joined as mid-level → 2022 senior → 2024 led X". That is the place for promotions.
- Mentoring, on-call and hiring deserve their own short theme ("How I work with the team"), because no single project carries them.

### Gaps
- No strong live site was found by a backend engineer with exactly one ~7-year employer. Long (5 years at Stripe) and Ricky Lee Whittemore (one employer since 2014) are the nearest.

## 3. How to write one item

### Takeaway
Use: problem → my role → decision, including the option rejected → result → what I'd change. Aim for about two minutes' reading. With no numbers, state the observable change and say plainly that it was not measured.

### Cited Findings
**Format and length**
- Five parts: problem (1–2 sentences), role (what you owned / what the team did / what you decided), decision (options, choice, why), result, what you would do differently. The last "does more for credibility than any metric". Readable in about two minutes — [Salari](https://salari.dev/writing/software-engineer-portfolio-website/) (undated; opinion from a staff mobile engineer who sells career services)
- Alternative: one paragraph of context + key technical decisions + outcome — [techinterview.org, 2026-04-26](https://www.techinterview.org/post/3233474627/personal-website-portfolio-engineers/)
- Include an "architecture we did not build" section and a "what did not improve" line; give a short summary, a five-minute path and optional detail — [Interview Copilot, 2026-08-28](https://interviewcopilot.co/blog/staff-engineer-technical-portfolio-2026) (vendor blog)
- For one-liners: action + scope + outcome — [techinterview.org, updated 2026-07-12](https://www.techinterview.org/post/3233474604/quantifying-impact-engineering-resume/)

**Wording examples**
- Weak: "Architected a scalable event-driven platform that improved performance and enabled future growth." Staff-level (illustrative, not a real project): "…I proposed two migration paths, aligned four teams on an incremental outbox design, and sequenced the rollout behind replay and rollback controls; p95 fell 41%, while the remaining consistency trade-off was documented for the payments team." — [Interview Copilot](https://interviewcopilot.co/blog/staff-engineer-technical-portfolio-2026)
- Real, decision as a headline: "Reuse, not rebuild. Adopt a platform already available internally, then add domain-specific Resolver and Translator logic." — [Card Hub PDF](https://github.com/sombra721/engineering-portfolio/blob/HEAD/Card_Hub_Engineering_Portfolio.pdf)
- Real, trade-off as Gain/Cost: "Dual-write migration with a no-guess parser and a flag. Gain: no downtime, instant rollback, no invented regions. Cost: temporary duplicate fields and some old addresses that need a human look." — [Taxi Al-Khair case study](https://github.com/BodaTheDev/case-studies/blob/HEAD/taxi-al-khair/README.md)
- Real, honest boundary: "I did not work on the mobile apps or the admin dashboard." — [Taxi Al-Khair case study](https://github.com/BodaTheDev/case-studies/blob/HEAD/taxi-al-khair/README.md)

**No metrics, or cannot share them**
- Best real example: "Quantitative latency and adoption improvements are not asserted because verified project-specific metrics were not available for this summary." It instead states what changed: clearer separation of APIs, easier to evolve and troubleshoot — [Card Hub PDF](https://github.com/sombra721/engineering-portfolio/blob/HEAD/Card_Hub_Engineering_Portfolio.pdf)
- Non-numeric impact counts: did it help pass an audit or retain an important user? Make work sound "exactly as good as it is" — [Julia Evans](https://jvns.ca/blog/brag-documents/)
- Substitutes: relative change ("Halved deploy time"), approximate scale ("5+ services"), project size ("Led 6-engineer effort"); do not claim more than you can defend — [techinterview.org](https://www.techinterview.org/post/3233474604/quantifying-impact-engineering-resume/)
- For confidential values use percentages, ranges, normalised figures or order of magnitude, with the time window and denominator — [Interview Copilot](https://interviewcopilot.co/blog/staff-engineer-technical-portfolio-2026)

### Inferences
- Suggested sizes: home card = title + one-line problem + one-line result (~40 words). Case study = 300–600 words, one simple diagram, 2–3 decisions. The ~1,100-word Taxi Al-Khair README is thorough but long for a first read; the 2-page Card Hub PDF is a good upper bound. The word ranges are judgment, not sourced.
- Title an item by the outcome or tension: "Moving billing off the monolith without a freeze", not "Billing Service v2".
- Use "I" for decisions and "we" for delivery. Name the split once.
- Sentence patterns to fill in: "The obvious fix was __. I argued against it because __." / "We accepted __ to get __." / "After launch, __ stopped happening." / "I'd now do __ earlier."
- If a number is an estimate, call it one.

### Gaps
- No controlled evidence that any format wins interviews.

## 4. How do people handle confidentiality?

### Takeaway
They publish design reasoning, not artefacts: a short disclosure line, simplified redrawn diagrams, domain nouns made generic, numbers softened or left out. Employer name and title usually stay.

### Cited Findings
- Full disclosure wording: "independently written, sanitized summaries of my professional engineering experience… No proprietary source code, confidential business metrics, credentials, or internal production diagrams are included." The diagram is labelled "simplified and illustrative" — [sombra721](https://github.com/sombra721/engineering-portfolio)
- Short version: "These are employer projects, so the write-ups contain no source code and no real data." It then points to a public repo for code — [BodaTheDev/case-studies](https://github.com/BodaTheDev/case-studies) (repo created 2026-12-01)
- Label on card: "Anonymized Case Study" — [Cleyton Soares](https://cleytonrs.github.io/portfolio/)
- Interactive models described as "illustrative models based on the types of systems I've worked with, not proprietary production diagrams" — [Shubham Pandey](https://shubham-pandey-sjcs.github.io/)
- Tone: "Private client work stays high-level; the goal is clarity, not theater." — [Lambiv Dzenyuy](https://my-portfolio-a0t.pages.dev/)
- "Scope sketch": strip domain nouns, draw the architecture with vendor-neutral parts, document constraints and trade-offs — [SlateGit](https://slategit.com/blog/developer-portfolio-confidential-work-nda) (undated, single blog, not legal advice)
- Do not publish incident timelines, customer names, internal documents or unreleased data without permission; describe controls rather than sensitive topology — [Interview Copilot](https://interviewcopilot.co/blog/staff-engineer-technical-portfolio-2026)
- Leave out screenshots of internal tools — [Salari](https://salari.dev/writing/software-engineer-portfolio-website/)

### Inferences
- One disclosure line per site or per case study is enough. Do not stamp "redacted" on everything.
- For incidents, write the class of failure and the lasting fix, not date, duration or customers affected.
- Anonymising the case while the CV names the employer gives little real protection. Assume readers will connect them, and publish only what would be fine with the name attached.
- Best step: have the manager or legal read the text before it goes live. The contract decides, not these examples.

### Gaps
- No authoritative legal source was consulted. Employment contracts vary by country.

## 5. How many items on the home page, and how many case studies?

### Takeaway
Three case studies, all linked from the home page. Add a short list of smaller work only if it shows something the three do not. Advice ranges from one to six, all of it opinion.

### Cited Findings
- Three: "Three case studies are enough. A fourth usually dilutes the first three." Home page: one-sentence role/level/specialty, three cards with problem in a line and result in a number, 2–3 writing links, then contact — [Salari](https://salari.dev/writing/software-engineer-portfolio-website/)
- 3–6 substantive projects; a senior site should be readable in about 30 seconds — [techinterview.org, 2026-04-26](https://www.techinterview.org/post/3233474627/personal-website-portfolio-engineers/)
- One flagship, "not a gallery" — [Interview Copilot, 2026-08-28](https://interviewcopilot.co/blog/staff-engineer-technical-portfolio-2026)
- Real counts: 4 (sombra721), 6 (BodaTheDev), 2 + open source (Cleyton Soares), 4 areas under Stripe (Long) — links above
- **Counter-evidence:** "Most reviewers don't click through to backend engineers' personal sites"; for backend work the site is often "a time sink that doesn't pay off" — [techinterview.org](https://www.techinterview.org/post/3233474627/personal-website-portfolio-engineers/) (opinion, no data)

### Inferences
- Pick the three to cover different signals: (1) hard migration or architecture decision; (2) reliability/incident work; (3) cross-team or people leverage.
- Ship one strong case study first, then add two.
- Because click-through may be low, the home page alone must prove level, and case studies should be linked directly from the CV and applications.

### Gaps
- No usage data on how recruiters or hiring managers read engineers' sites.

## 6. Real sites reviewed

### Takeaway
The best models are sombra721 (case-study content), James Long (structure for one employer) and BodaTheDev (trade-off writing). Two of the three starting points are weak, and the third is an unfinished template. Page text was reviewed, not visual design.

### Cited Findings
**Starting points**
- **anteo.pages.dev** — *Not a real portfolio.* The header, page title and footer say "Your Name", and testimonials come from "TechCorp" and "DataFlow". `/work` now returns 404; content is at [/cases/payment-system-rebuild](https://anteo.pages.dev/cases/payment-system-rebuild). Do not cite its figures (60%, 99.9%) as real. *Useful:* the skeleton: Overview, Problem, Constraints, Approach, Key Decisions with "Alternatives considered", Result, Learnings.
- **[bharatkse.github.io/projects](https://bharatkse.github.io/projects)** (backend & cloud engineer) — *Strong:* 4 cards, linked repos and posts. *Weak:* says "production environments" but names no employer, role or result; includes a Flask JWT to-do, which reads junior.
- **[413d.github.io/about](https://413d.github.io/about)** (senior full-stack) — *Strong:* has a leadership section and a clear contact prompt. *Weak:* mostly tool lists; no case studies, employers or results.

**Better examples**
1. **[sombra721](https://github.com/sombra721/engineering-portfolio)** — Staff backend, PayPal/Venmo. *Strong:* 2-page PDF with "My ownership", decisions, trade-offs, failure handling, and an honest no-metrics note. *Weak:* PDFs behind a README; no "what I'd change" in the Card Hub PDF; little on people or incidents.
2. **[James Long](https://web.archive.org/web/20260814154254/https://jlongster.com/work)** — Staff at Stripe 2020–2025 (frontend-leaning). *Strong:* one employer split into themes; short first, detail on demand; explains why the work mattered across teams. *Weak:* typos, few results, no explicit rejected options; now offline.
3. **[BodaTheDev](https://github.com/BodaTheDev/case-studies)** — backend engineer; does not claim senior. *Strong:* three options considered, Gain/Cost list, "What I would improve next", states what they did not do. *Weak:* six similar items, long, little measured outcome.
4. **[Cleyton Soares](https://cleytonrs.github.io/portfolio/)** — Senior .NET, 7+ years. *Strong:* level, specialty and scale on the first screen (3M+ transactions/day, 7+ engineers mentored). *Weak:* the "case studies" are one paragraph each, with no decision or trade-off, so the numbers are unexplained.
5. **[Mark Janzer](https://markjanzer.com/about.html)** — Founding/Staff, full-stack. *Strong:* one paragraph shows scope growth (team 1→25, $0→$5M ARR). *Weak:* no proof of any single decision.
6. **[Mayank Raj](https://mayankraj.com/)** — Staff, Infrastructure at Stripe. *Strong:* proves depth through selected writing and recorded talks, avoiding confidential work. *Weak:* says almost nothing about what they did at Stripe.
7. **[Ricky Lee Whittemore](https://rickylee.pages.dev/work)** — Staff at Fueled/10up since 2014. *Strong:* one long, named client case study (Microsoft Mosaic). *Weak:* one 2024 project stands for 15+ years, and "our team" blurs the personal role.
8. **[Nithyakala Rajendran](https://www.nithis.in/)** — Senior full-stack, IBM 2016–2022. *Weak:* about a dozen equal bullets for the latest job, mixing SSO leadership with routine UI work; featured projects include a sample shop. *Strong:* complete and dated.

### Inferences
- Common failures: tool lists, unexplained big numbers, "we/our team" with no personal role, too many equal items, demo apps next to real work.
- Very few sites show incidents, mentoring detail or influence. Doing that well would stand out.
- **Suggested page plan:** (1) one sentence: level, specialty, tenure; (2) three case-study cards; (3) role strip for the 7 years; (4) short "How I work with the team": mentoring, on-call, reviews, hiring; (5) optional writing; (6) contact and CV. One confidentiality line near the case studies.

### Gaps
- Portfolio claims (titles, metrics) are self-reported and were not verified.
- The sample came from search, so it is not representative. Two GitHub examples were created in December 2026 and have no track record.
