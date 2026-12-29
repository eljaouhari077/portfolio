---
steps:
  - title: Invite
    text: "The owner added a manager or a writer. A manager could do almost everything except change the billing, delete the account or remove the owner."
  - title: Draft
    text: "A writer could only prepare posts."
  - title: Decide
    text: "The owner accepted the draft, rejected it or asked for changes."
  - title: Lock
    text: "Once a draft was accepted, the writer could no longer edit it."
break:
  button: Let the writer approve
  hint: "A small simulation. The writer skips the screen and sends the approval by hand."
  path:
    - at: Invite
    - at: Draft
    - at: Decide
      fails: true
      say: "Refused. Only the owner can accept a draft, so nothing changes."
    - at: Decide
      say: "Now the owner accepts it."
    - at: Lock
      say: "The draft is locked. The writer can no longer edit it."
hard:
  text: "Anyone can send a request by hand, without the button. So the server compared the user in the login token with the owner saved on the account. If they did not match, the request was refused."
notes:
  - title: The choice
    text: "The server code checked each request. The cost was that every new endpoint had to remember its own check."
  - title: Built with
    text: "Firebase, Firestore rules, Node.js and PostgreSQL."
---
