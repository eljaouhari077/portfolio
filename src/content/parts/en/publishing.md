---
title: Publishing
description: How Hypefury sent thousands of posts a day to six social networks, and how I fixed Twitter threads that posted twice.
intro:
  - "Thousands of posts a day, to X, LinkedIn, Instagram, Threads, Bluesky and TikTok."
  - "Hypefury's first product was built around Twitter, so LinkedIn users had to connect a Twitter account first. In the second product, every network stood on its own. I designed and built its publishing system."
steps:
  - title: Schedule
    text: "The user picked a time for the post."
  - title: Find
    text: "Every minute, a job looked for posts that were due."
  - title: Queue
    text: "Each network had its own queue and its own worker."
  - title: Publish
    text: "The worker sent the post and saved the ID it got back. A Twitter thread went out one post at a time."
  - title: Retry
    text: "Temporary errors were tried again. If a text post got no clear answer, the system checked the user's latest posts before sending it again. If the post itself was the problem, it stopped and the user saw why."
break:
  button: Make a network fail
  hint: "A small simulation. One text post goes through the steps, and the network fails."
  path:
    - at: Schedule
    - at: Find
    - at: Queue
    - at: Publish
      fails: true
      say: "The network gave no clear answer. Is the post online or not?"
    - at: Retry
      say: "The system looks at the user's latest posts. It is not there, so sending it again is safe."
    - at: Publish
      say: "Only this post is sent again. This time it works."
hard:
  text: "Twitter threads could post twice. Twitter accepted a post, but the app failed before saving its ID, so the retry sent the same post again. In April 2025 I changed the order: once Twitter confirms, remove the job, then save the ID."
  orders:
    - label: Before
      steps: ["Send the post", "Save its ID", "Remove the job"]
      failsAt: Save its ID
      result: "The job was still in the queue, so the post went out again."
    - label: After
      steps: ["Send the post", "Remove the job", "Save its ID"]
      failsAt: Save its ID
      result: "The job was gone, so nothing was sent again. The cost: the thread could stop partway."
  failLabel: fails here
notes:
  - title: The choice
    text: "I suggested keeping the queue inside PostgreSQL instead of adding Redis. The load was low enough, and it meant one less service to run. The cost: if the database went down, the queue went down too."
  - title: Built with
    text: "TypeScript, Node.js and PostgreSQL, with PGMQ for the queues. Teammates extended the system later."
---
