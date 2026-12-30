---
steps:
  - title: Notice
    text: "Sentry alerted the team to an error."
  - title: Stop
    text: "The team rolled back the release if it caused the problem."
  - title: Trace
    text: "Logs helped narrow down what went wrong."
  - title: Reproduce
    text: "The team recreated the problem on a test account."
  - title: Fix
    text: "The team shipped a fix and added a test for the bug."
break:
  button: Release a bug
  hint: "A bug slips through testing."
  path:
    - at: Notice
      say: "Sentry reports an error after the release."
    - at: Stop
      say: "The team rolls back the release."
    - at: Trace
    - at: Reproduce
      say: "The same post fails on a test account."
    - at: Fix
      say: "The fix goes out and the customer is told."
hard:
  text: "Customers often spotted problems first. Some never reported them. Sentry gave the team enough context to investigate with fewer questions for customers."
notes:
  - title: The choice
    text: "Passing tests sent changes to staging automatically. The team decided when to release them to customers."
  - title: Built with
    text: "GitHub Actions, Google Cloud, Playwright and Sentry."
---
