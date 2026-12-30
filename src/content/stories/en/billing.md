---
steps:
  - title: Choose
    text: "Customers picked a subscription."
  - title: Pay
    text: "Stripe or Paddle handled checkout."
  - title: Confirm
    text: "Hypefury verified the payment update."
  - title: Update
    text: "The new plan appeared in the customer's account."
break:
  button: Send the payment message twice
  hint: "The customer pays once. The provider sends two confirmations."
  path:
    - at: Choose
    - at: Pay
    - at: Confirm
      say: "Hypefury accepts the confirmation."
    - at: Update
      say: "The new plan is active."
    - at: Confirm
      say: "The same confirmation arrives again."
    - at: Update
      say: "The plan is already active, so nothing changes."
hard:
  text: "A customer could upgrade and cancel minutes later. Even if the upgrade arrived last, the cancellation still stood."
notes:
  - title: The choice
    text: "Paddle handled sales tax for new subscriptions. Existing Stripe customers could keep their plans."
  - title: Built with
    text: "Stripe and Paddle. The Paddle backend used Node.js, Express and PostgreSQL."
---
