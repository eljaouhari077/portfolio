---
steps:
  - title: Notice
    text: "Sentry showed an error when it happened, with what the user had done just before."
  - title: Stop
    text: "If a release had caused it, that release was rolled back first."
  - title: Trace
    text: "The search started from the user and followed the logs to the step that failed."
  - title: Reproduce
    text: "The post was copied to a test account, to make it fail the same way."
  - title: Fix
    text: "The fix went out with a test, so the bug would not come back. Then the customer was told."
break:
  button: Release a bug
  hint: "A small simulation. A release goes out with a bug that the tests did not catch."
  path:
    - at: Notice
      say: "Sentry shows the error, and what the user did just before."
    - at: Stop
      say: "The new release caused it, so it is rolled back first."
    - at: Trace
    - at: Reproduce
      say: "The logs show where it broke. It now fails on a test account too."
    - at: Fix
      say: "The bug is fixed, a test is added, and the customer is told."
hard:
  text: "Users often found errors before the team did, and some never reported them. Sentry was added in 2026 for that reason. It saved a lot of back and forth with users."
notes:
  - title: The choice
    text: "In the first product, staging updated by itself after the tests passed, but a person started every production release."
  - title: Built with
    text: "GitHub Actions and Google Cloud, then Playwright and Sentry in the second product."
---
