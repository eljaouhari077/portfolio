---
steps:
  - title: Invite
    text: "Owners invited teammates as writers or managers."
  - title: Draft
    text: "Writers prepared posts for review."
  - title: Decide
    text: "The owner could approve a draft, reject it or request changes."
  - title: Lock
    text: "Writers couldn't edit approved posts."
break:
  button: Let the writer approve
  hint: "A writer tries to approve their own draft."
  path:
    - at: Invite
    - at: Draft
    - at: Decide
      fails: true
      say: "Only the owner can approve this draft."
    - at: Decide
      say: "The owner approves it."
    - at: Lock
      say: "The writer can no longer edit the approved post."
hard:
  text: "Hiding the approval button wasn't enough. Hypefury checked who was asking, even when someone skipped the review screen."
notes:
  - title: The choice
    text: "Managers could schedule posts, but only owners could change billing or delete the account."
  - title: Built with
    text: "Firebase, Firestore rules, Node.js and PostgreSQL."
---
