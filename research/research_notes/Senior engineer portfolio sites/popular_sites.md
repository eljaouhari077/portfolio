# Popular and respected software engineer websites: what they share

Method, checked 2026-12-29:
- **HN count**: I pulled every comment in 10 "favourite blogs / best personal sites" threads (2009–2026) and counted distinct commenters who linked each domain. Threads: [2021](https://news.ycombinator.com/item?id=27302195), [2019](https://news.ycombinator.com/item?id=19114037), [2025](https://news.ycombinator.com/item?id=42604529), [2022, design only](https://news.ycombinator.com/item?id=32571343), [2016](https://news.ycombinator.com/item?id=12804406), [2024](https://news.ycombinator.com/item?id=40774277), [2023](https://news.ycombinator.com/item?id=38765176), [2009](https://news.ycombinator.com/item?id=458031), [2026](https://news.ycombinator.com/item?id=48972858), [2021b](https://news.ycombinator.com/item?id=27173728). "14/6" means 14 people across 6 threads. The samples are small, and a link is not always praise.
- **GitHub stars**: read live from the GitHub API.
- **Site facts**: I rendered each homepage at 1280x800 and 390x800. Word counts are visible homepage text. MB is uncompressed bytes in the first ~5 seconds, so real transfer is smaller. CV/contact was checked by scanning homepage links, so icon-only or menu-hidden links may be missed.
- **Reddit could not be read** (blocked; two archive APIs returned errors). No Reddit opinion here is first-hand.

## Which engineer sites are cited most often, by whom, and with what evidence of popularity?

### Takeaway
There are two separate kinds of popular. HN readers name writing sites (Dan Luu, Gwern, Julia Evans, Ciechanowski). GitHub, Awwwards and portfolio roundups name designed sites (Brittany Chiang, Bruno Simon). Few sites score on both.

### Cited Findings
**Named by HN readers**

| Site | HN count | HN stories at 100+ points |
|---|---|---|
| [danluu.com](https://danluu.com) | 14/6 | 150 |
| [gwern.net](https://gwern.net) (writer, not a portfolio) | 12/6 | 102 |
| [jvns.ca](https://jvns.ca) | 11/4 | 164 |
| [ciechanow.ski](https://ciechanow.ski) | 8/5 | 25 |
| [acko.net](https://acko.net) | 8/3 | not counted |
| [brandur.org](https://brandur.org) | 5/4 | not counted |
| [simonwillison.net](https://simonwillison.net) | 5/2 | 207 |
| [joshwcomeau.com](https://www.joshwcomeau.com) | 5/2 | 36 |
| [maggieappleton.com](https://maggieappleton.com) | 4/3 | 12 |
| [tonsky.me](https://tonsky.me) | 4/2 | 42 |

- Story totals come from the [HN Algolia API](https://hn.algolia.com/api). They measure article success, not homepage quality, and include subdomains. Others: overreacted.io 26, lethain.com 25, addyosmani.com 17, kentcdodds.com 5, rauchg.com 5, leerob.io 5.

**Open-sourced sites (stars / forks)**
- Brittany Chiang v4: 8,295 / 4,164. This is her *previous* design, last pushed July 2024. — [GitHub](https://github.com/bchiang7/v4)
- Dan Abramov, overreacted.io: 7,275 / 1,694 — [GitHub](https://github.com/gaearon/overreacted.io)
- Lee Robinson: 7,567 / 1,445. The repo is now named next-mdx-blog, so many stars may be for the template. — [GitHub](https://github.com/leerob/next-mdx-blog)
- Soumyajit Behera's template portfolio: 6,541 / 3,431 — [GitHub](https://github.com/soumyajit4419/Portfolio)
- Bruno Simon 2019: 4,749 / 1,036; 2025 version: 2,163 / 383 — [2019](https://github.com/brunosimon/folio-2019), [2025](https://github.com/brunosimon/folio-2025)
- Henry Heffernan: 2,622 / 366 — [GitHub](https://github.com/henryjeff/portfolio-website)
- Kent C. Dodds: 2,502 / 647 — [GitHub](https://github.com/kentcdodds/kentcdodds.com)
- Takuya Matsuyama: 2,464 / 696 — [GitHub](https://github.com/craftzdog/craftzdog-homepage)
- Tania Rascia: 2,133 / 533 — [GitHub](https://github.com/taniarascia/taniarascia.com)
- Guillermo Rauch: 1,429; Anthony Fu: 1,100 — [rauchg](https://github.com/rauchg/blog), [antfu](https://github.com/antfu/antfu.me)

**Lists and awards**
- emmabostian/developer-portfolios has 28,124 stars. It is a long, open list, so being on it proves little. Of the names I searched, only Chiang, Simon and Robinson are on it. — [GitHub](https://github.com/emmabostian/developer-portfolios)
- Bruno Simon won Awwwards Site of the Month, November 2019. — [Awwwards](https://awwwards.com/bruno-simon-portfolio-wins-site-of-the-month-november.html)
- His rebuilt site won Site of the Day on 21 January 2026, scoring 8.11. — [Awwwards](https://www.awwwards.com/sites/brunos-portfolio)
- The rebuilt site also reached 777 points and 188 comments on HN in December 2025. — [HN](https://news.ycombinator.com/item?id=46206531)
- A student's macOS-style portfolio got 683 points and 191 comments in 2021. The domain no longer resolves. — [HN](https://news.ycombinator.com/item?id=27084995)

### Inferences
- Brittany Chiang is popular as a *layout to copy*. HN's index returned no stories or comments for her domain. Her evidence is stars, forks and career-site roundups.
- For working engineers, the best-supported cases are Chiang and Rascia (stars) and Brandur (HN count).

### Gaps
- Weaker evidence for Paco Coursey (317 stars, archived repo), Emil Kowalski, Cassidy Williams, Eugene Yan and Lynn Fisher. They are included as structure examples, not as proven "most popular".
- No Reddit data. No traffic figures.

## What does each site show, and how is it built?

### Takeaway
Most show a name, a one-line role and plain text on the first screen. Most organise by writing or by project. Listing work by employer on the homepage is rare: Chiang does it fully, Rascia as a short timeline.

### Cited Findings
All rows are my own observation of the linked site on 2026-12-29. "CV" means a CV link found on the homepage.

**(a) Known people**

| Site | First screen | Organised by | Homepage words | CV / contact |
|---|---|---|---|---|
| [leerob.com](https://leerob.com) | Handle, short bio with a Default/Long switch, one illustration | Notes, then blogs | 166 | None found |
| [rauchg.com](https://rauchg.com) | Name and a dated list of posts with view counts | Writing | 78 | X link only |
| [joshwcomeau.com](https://www.joshwcomeau.com) | Illustrated sky, 3D-style avatar, editable generative art | Articles, categories, courses | 1,024 | Contact page |
| [antfu.me](https://antfu.me) | Name, one line, then project badges: Working at, Creator of, Core team of, Maintaining | Open-source role | 220 | None found; Sponsors link |
| [kentcdodds.com](https://kentcdodds.com) | Mission line, koala art, two buttons (blog, course) | Courses and blog | 489 | Contact and Resume |
| [addyosmani.com](https://addyosmani.com) | Large name, stage photo, dense bio, book covers | Books, then writing | 601 | LinkedIn |
| [overreacted.io](https://overreacted.io) | Post titles only | Writing | 818 | None found |
| [lethain.com](https://lethain.com) | One paragraph naming four books, then posts | Writing | 7,546 | None found |
| [danluu.com](https://danluu.com) | Bare list of dated links | Writing | 1,449 | None found |
| [jvns.ca](https://jvns.ca) | Name, two lines, recent posts | Writing by category | 5,701 | None found |
| [cassidoo.co](https://cassidoo.co) | Name, role, city, photo, short bio | Posts | 254 | None found; socials |
| [emilkowal.ski](https://emilkowal.ski) | Name, role, current and past employers | Projects | 189 | None found |
| [paco.me](https://paco.me) | Name, two sentences, three columns | Building / Projects / Writing | 193 | Email |

**(b) Working engineers and independents**

| Site | First screen | Organised by | Homepage words | CV / contact |
|---|---|---|---|---|
| [brittanychiang.com](https://brittanychiang.com) (Senior Frontend Engineer, Klaviyo) | Fixed left column with name, role, one-line pitch and section links; bio on the right | Employer, then projects, then writing | 652 | "View Full Résumé" PDF, LinkedIn |
| [taniarascia.com](https://www.taniarascia.com) (Principal) | Greeting, title, four-row career timeline with linked numbers | Timeline, posts, projects | 535 | Resume page, email |
| [brandur.org](https://brandur.org) | Two sentences and a photo | Writing by length | 431 | None found |
| [eugeneyan.com](https://eugeneyan.com) (now at Anthropic) | One sentence on what he works on, his employer, then posts | Latest, most read, talks | 557 | LinkedIn |
| [tonsky.me](https://tonsky.me) | Two lines plus what he consults on | Writing by year, starred | 532 | Email in the intro |
| [robbowen.digital](https://robbowen.digital) (independent) | "Hi, my name is Robb", role, place, portrait, "Hire me" | Approach, writing, open source | 300 | "Hire me" email button |

- Chiang's jobs each get dates, title, employer, a short paragraph of about 105–435 characters, and skill tags. Two projects carry numbers (100k+ installs; 6k+ stars). — [Site](https://brittanychiang.com)
- Rascia's web résumé gives six bullets to the current job and only a title and dates to the oldest two. The numbers sit mostly in open source and writing: 175+ articles, 20,000+ stars. — [Resume](https://www.taniarascia.com/resume/)
- Owen's work page describes four themes and names clients in passing (Aardman, UNHCR, Honda). My fetch found no case studies on it. — [Work](https://robbowen.digital/work/)

**(c) Themed or interactive**

| Site | First screen | Concept | CV / contact |
|---|---|---|---|
| [bruno-simon.com](https://bruno-simon.com) | Loading ring, then a jeep in a 3D world | Drive to find the projects | Inside the 3D world; no page text found |
| [henryheffernan.com](https://henryheffernan.com) | Black boot screen with a "Start" button | A 3D retro computer | Not checked past Start |
| [acko.net](https://acko.net) | WebGL tube logo, blog below | 3D header on a normal blog | None found |
| [ciechanow.ski](https://ciechanow.ski) | Plain header and the latest essay | The interactive figures *are* the content (120 canvases) | Email |
| [lynnandtonic.com](https://lynnandtonic.com) | Name, role and a table of contents (15 words) | A new design each year | None found |
| [craftz.dog](https://www.craftz.dog) | Voxel campfire scene with links | Small 3D scene as navigation | None found |

**Phones**
- None of the pages I measured scrolled sideways at 390px.
- Text sites simply stack. Chiang's fixed column becomes a normal header, and her page grows from 3,881 to 5,314px tall.
- Josh Comeau's avatar art was gone from the phone first screen in my capture.
- Heffernan's site shows phone users: "WARNING: This experience is best viewed on a desktop or laptop computer." — [Site](https://henryheffernan.com)
- Simon's homepage loaded about 6.6–6.9 MB, against 0.05 MB for danluu.com.
- Lynn Fisher's 2025 design stretched like elastic on resize, but switched to an ordinary layout under 500px. — [Case study](https://lynnandtonic.com/thoughts/entries/case-study-2025-refresh/)

### Inferences
- Common structure: name, one-sentence role, current employer, a short list of proof, then links out. About 150–650 homepage words outside the long archives.
- Known people often leave out a CV. The two senior/principal employees, Chiang and Rascia, both include one.
- Lasting "themed" sites often keep the content as normal HTML and put the effect around it (acko.net, Comeau, Fisher).

### Gaps
- I saw only the opening of the 3D sites, not a full visit. xeiaso.net blocked my browser, so it is left out.

## What is praised and criticised in each group?

### Takeaway
Known people are praised for the writing, not the layout. Chiang's layout is praised as a model but is so common that it no longer stands out. 3D sites get attention and admiration, with steady complaints about loading and finding information.

### Cited Findings
**(a) Writing-led sites**
- Comeau: posts are "always next-level, you can tell there's passion in the details". — [HN, 2025](https://news.ycombinator.com/item?id=42606168)
- Appleton is named for "her take on a digital garden" ([HN, 2022](https://news.ycombinator.com/item?id=32577563)). Another reader calls the illustrations "gorgeous" ([HN](https://news.ycombinator.com/item?id=32578930)).
- Gwern's design splits people: "by far and large the best I know in terms of design" ([HN](https://news.ycombinator.com/item?id=32571832)) against "The design is really bad imo" ([HN](https://news.ycombinator.com/item?id=32575565)).
- Dan Luu's bare page is also disputed: "page wide reading view... not at all good UX" ([HN](https://news.ycombinator.com/item?id=32576202)); a reply says plain text is "responsive by design" ([HN](https://news.ycombinator.com/item?id=32577678)).

**(b) Chiang's layout**
- Her README says it is "always disheartening" to find copies without credit. Forking is allowed with a link back. — [README](https://github.com/bchiang7/v4)
- One 2026 guide lists it under "Portfolios Worth Studying" and praises the clean layout and crisp type. — [soychristian.com](https://soychristian.com/contents/developer-portfolio-guide/) (secondary source)
- A recruiting firm calls it the most-copied developer portfolio online, but its link does not support the claim. — [Standout, May 2026](https://standout.work/blog/portfolio-for-senior-software-engineers) (sells recruiting)
- On templates in general: "the recruiter has seen your exact template before, maybe twice that week." — [SlateGit, 2026](https://slategit.com/blog/portfolio-templates-for-developers-2026) (sells portfolios, cites no evidence, not said about Chiang)

**(c) Bruno Simon, from the December 2025 HN thread**
- For: "The unique UX... is what makes this site go viral... If it were 'good' UX, e.g. a standard portfolio site, no one would care". — [HN](https://news.ycombinator.com/item?id=46213118)
- For, with a limit: good if you hire "someone to make a game on the web", not for business sites. — [HN](https://news.ycombinator.com/item?id=46213971)
- Against: "it functions poorly as a website". — [HN](https://news.ycombinator.com/item?id=46212411)
- Against: if it is a personal website, "then unusable". — [HN](https://news.ycombinator.com/item?id=46207328)
- Against: "it takes so long to load that I've closed the tab before seeing anything". — [HN](https://news.ycombinator.com/item?id=46226792)
- Short attention: spent "about 30 seconds", thought "this is cool!" and moved on. — [HN](https://news.ycombinator.com/item?id=46208154)
- Older complaint: poor frame rate on desktop and laptop made "even navigation difficult". — [HN, 2023](https://news.ycombinator.com/item?id=35118189)
- Awwwards judges gave accessibility 6.60, the lowest item in its developer score. — [Awwwards](https://www.awwwards.com/sites/brunos-portfolio)
- Simon says it ended up "boosting my career in crazy ways". He works in and teaches Three.js. — [Mux, 2024](https://www.mux.com/blog/3d-web-development-and-beyond-a-chat-with-bruno-simon)

**Other themed sites**
- acko.net: "A jaw-dropping website" ([HN, 2016](https://news.ycombinator.com/item?id=12804844)), but also "technically impressive, but experience wise, it's amazingly bad" ([HN, 2022](https://news.ycombinator.com/item?id=32576087)).
- The macOS clone: "it should help you get hired!" ([HN, 2021](https://news.ycombinator.com/item?id=27087328)). Its author agreed the shell was "a little bit too much for my poor open-source projects" ([HN](https://news.ycombinator.com/item?id=27087215)).
- Heffernan's site drew only 29 points on HN in 2022 ([HN](https://news.ycombinator.com/item?id=31313187)), despite 2,622 GitHub stars.

### Inferences
- A 3D site is strong proof when 3D web work is the job. For a general senior role it proves one skill and hides the rest.
- Awards and points measure delight. They do not show that a hiring manager found the CV.

### Gaps
- No first-hand hiring-manager view of Chiang clones or of Simon's site was found.

## Which patterns can a little-known senior engineer copy, and which only work because the person is famous?

### Takeaway
Copy the clear parts: role in one sentence, named employers, a few proven results, a visible CV and email, and one or two strong pieces of writing. Do not copy the silence of famous sites, which works because visitors already know who they are.

### Cited Findings
- About 60 hiring managers, mostly React team leads and recruiters, were surveyed in 2021. Most would look at a site, but lacking one would not hurt. A poor or outdated one could. — [HN post by the author](https://news.ycombinator.com/item?id=28233243) (original article is offline)
- Reported figures from it: 51% said no portfolio would not hurt; an engineering manager said "Your resume or your LinkedIn profile is the first thing I'll see." — [soychristian.com](https://soychristian.com/contents/developer-portfolio-guide/) (secondary)
- Content can beat looks. One engineer was hired "out of the blue" from posts on Kubernetes and Istio, on a blog that "looks like absolute shit". — [HN, 2024](https://news.ycombinator.com/item?id=41657023)
- A simple look can also win. One person says their site was why they were chosen, and the manager "liked how minimalist it was". The same person says big companies mostly ignore sites, while small ones care. — [HN, 2025](https://news.ycombinator.com/item?id=46020624)
- Unusual sites give "more variance of opinion": some people like them more, some less. — [HN, 2024](https://news.ycombinator.com/item?id=41656893)
- A site can backfire: "my personal website probably hurt me more than helped." — [HN, 2024](https://news.ycombinator.com/item?id=41656539)
- A 2016 review of 50 r/webdev portfolios found accessibility the biggest mistake. It also criticised percentage skill bars, near-identical layouts, missing live links and overstated roles. — [freeCodeCamp](https://www.freecodecamp.org/news/i-reviewed-fifty-portfolios-on-reddit-and-this-is-what-i-learned-e5d2b43150bc/) (old, mostly juniors)

### Inferences
**Can be copied**
- One-sentence role and speciality on the first screen (Chiang, Yan, tonsky).
- A short career timeline with linked proof (Rascia).
- Jobs with dates, a short result and tags (Chiang), but with a different look.
- Labels for the exact role: creator, core team, maintainer (Fu). This also answers the "overstated role" complaint.
- A CV and email reachable without scrolling. Chiang's résumé link sits lower, so improve on it.
- One personal touch on top of normal HTML: an illustration, a small scene or a figure that explains real work (Comeau, Rascia, Ciechanowski).
- If using 3D, keep it optional, show the text first and give phones a light version.

**Mostly needs fame**
- A bare list of posts with no introduction (Abramov, Rauch, Luu).
- No CV, contact or job history.
- Books, courses or view counts as the main proof (Osmani, Larson, Dodds, Rauch).
- A project list of names alone (Fu, Coursey). It works because readers know Vitest or ⌘K; others need a line on what it did.
- A full game as the only way in (Simon).

### Gaps
- Evidence that any layout raises interview rates: none found. Hiring stories are self-reported, and people who were helped are more likely to post.
- Vendor claims on seconds spent per portfolio conflict (about 15 seconds to 3 minutes), so I left them out as evidence.
- Little evidence is specific to senior, staff or principal hiring.
