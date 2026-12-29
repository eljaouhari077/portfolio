---
steps:
  - title: Choose
    text: "The customer picked a plan."
  - title: Pay
    text: "They paid in the Stripe or Paddle checkout. Card details never reached Hypefury's servers."
  - title: Confirm
    text: "Stripe or Paddle sent a signed message. Without a valid signature, it was refused."
  - title: Update
    text: "The new plan was saved, and the page updated within a few seconds."
break:
  button: Send the payment message twice
  hint: "A small simulation. A customer pays, and the same payment message arrives two times."
  path:
    - at: Choose
    - at: Pay
    - at: Confirm
      say: "The signature is valid, so the message is accepted."
    - at: Update
      say: "The new plan is saved."
    - at: Confirm
      say: "The same message arrives again."
    - at: Update
      say: "It saves the same plan again, so nothing changes for the customer."
hard:
  text: "Messages could also arrive in the wrong order. The system saved the time of the last one it had used and ignored anything older. A late upgrade could not undo a cancellation."
notes:
  - title: The choice
    text: "Paddle was added because it handled sales tax. Active Stripe customers stayed on Stripe. The cost was a bigger fee and two systems side by side."
  - title: Built with
    text: "Stripe, and Paddle with Node.js, Express and PostgreSQL."
---
