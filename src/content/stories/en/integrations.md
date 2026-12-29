---
steps:
  - title: Log in
    text: "Users connected X, LinkedIn, Threads, Bluesky, Instagram and TikTok."
  - title: Import
    text: "Their past posts were brought in when they first joined."
  - title: Stay connected
    text: "Logins renewed by themselves. A daily job looked for the ones about to expire for good and emailed those users."
  - title: Upload
    text: "Large files went straight from the browser to storage, in parts. An interrupted upload continued where it had stopped."
  - title: Publish
    text: "Each network got the post in a format it accepted."
break:
  button: Let a login run out
  hint: "A small simulation. In a few days, a login will no longer be able to renew by itself."
  path:
    - at: Log in
    - at: Import
    - at: Stay connected
      fails: true
      say: "This login is about to expire for good. The user gets an email."
    - at: Log in
      say: "The user connects the account again."
    - at: Stay connected
    - at: Upload
    - at: Publish
      say: "The new login works, and posts keep going out."
hard:
  text: "The Threads API was only a few months old, its documentation was thin, and the login library did not support it. A small patch added Threads to the library."
notes:
  - title: The choice
    text: "The library was patched, not copied into a separate project. The cost was checking the patch at every update."
  - title: Built with
    text: "TypeScript, Node.js, OAuth and AWS S3."
---
