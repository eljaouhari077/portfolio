---
steps:
  - title: Log in
    text: "Users linked their social accounts."
  - title: Import
    text: "Hypefury brought in their past posts."
  - title: Stay connected
    text: "Most connections renewed automatically."
  - title: Upload
    text: "Large uploads could resume after an interruption."
  - title: Publish
    text: "Hypefury adapted each post to the network's format."
break:
  button: Let a login run out
  hint: "One account needs the user to sign in again."
  path:
    - at: Log in
    - at: Import
    - at: Stay connected
      fails: true
      say: "Hypefury emails the user before the connection expires."
    - at: Log in
      say: "The user reconnects the account."
    - at: Stay connected
    - at: Upload
    - at: Publish
      say: "The connection is back and posts keep going out."
hard:
  text: "Threads was new, and the login library didn't support it yet. Extending the library let users connect Threads like any other account."
notes:
  - title: The choice
    text: "Keeping one login library meant checking the Threads change after each update."
  - title: Built with
    text: "TypeScript, Node.js, OAuth and AWS S3."
---
