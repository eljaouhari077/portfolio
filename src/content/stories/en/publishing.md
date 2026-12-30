---
steps:
  - title: Schedule
    text: "The author chose when to publish."
  - title: Find
    text: "Hypefury picked up posts as they came due."
  - title: Queue
    text: "Each network had its own queue."
  - title: Publish
    text: "Posts went out on the selected networks."
  - title: Retry
    text: "Hypefury retried temporary failures and flagged posts that needed edits."
break:
  button: Make a network fail
  hint: "A network stops responding after Hypefury sends a text post."
  path:
    - at: Schedule
    - at: Find
    - at: Queue
    - at: Publish
      fails: true
      say: "The network gives no clear answer. Did the post go out?"
    - at: Retry
      say: "Hypefury checks the latest posts and can't find it."
    - at: Publish
      say: "Hypefury tries again. This time it works."
hard:
  text: "After a crash, Hypefury could publish a tweet twice. The fix stopped retries as soon as Twitter confirmed the tweet, even if that left a thread unfinished."
notes:
  - title: The choice
    text: "Keeping the queues in PostgreSQL meant fewer services to run. A database outage would pause publishing too."
  - title: Built with
    text: "TypeScript, Node.js, PostgreSQL and PGMQ."
---
