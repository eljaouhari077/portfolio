---
steps:
  - title: Plan
    text: "Users wrote posts, saved drafts and placed them on a calendar."
  - title: Reply
    text: "One inbox brought tweets, messages and mentions together."
  - title: Measure
    text: "For almost every network, a post's numbers were saved once a day for its first week, so users could see it grow."
  - title: Stay in sync
    text: "When a post was scheduled, moved or published, open pages updated by themselves."
hard:
  text: "In the first product, live updates came with the database. The second ran on PostgreSQL, so they had to be added. The server only told open pages that something had changed. Each page then fetched the new data itself, and the server checked who was asking."
notes:
  - title: The choice
    text: "The numbers went into Elasticsearch, which is made for adding them up and for searching text. The cost was a second system to run and keep in sync."
  - title: Built with
    text: "Vue 2 and Firebase in the first product. Vue 3, Nuxt 3 and Supabase Realtime in the second. Elasticsearch for the numbers."
---
