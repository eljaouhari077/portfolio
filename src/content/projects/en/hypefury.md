---
title: Hypefury
summary: A social media scheduling app with 100,000+ registered users and 10,000+ subscriptions. 2019 to 2026, senior engineer from 2023. Owned much of the architecture and made decisions that shaped the product.
order: 1
website: https://hypefury.com
parts:
  - title: The dashboard
    drawing: app
    text: "Built core parts of the screens users worked in every day, such as one inbox for their tweets, messages and mentions, and the stats for each post."
  - title: Billing
    drawing: billing
    text: "Built payments with Stripe and Paddle, both running at the same time. The webhook code checked signatures, was idempotent and ignored out-of-order events, so a repeated or late webhook could not mess up a customer's plan."
  - title: Publishing
    drawing: publishing
    text: "Designed and built the system that sent thousands of posts a day to six social networks. If one network had a problem, its posts were tried again later, and the other networks kept going."
  - title: AI writing
    drawing: ai
    text: "Built AI drafts that sounded like the user, with RAG. Their past posts were stored as vectors, and the closest ones went to the model as examples. It worked with several AI providers, and users picked the one they wanted."
  - title: Integrations
    drawing: integrations
    text: "Built most of the connections to X, LinkedIn, Instagram, Threads, Bluesky and TikTok. Users logged in once, and got an email if they had to do it again."
  - title: Team access
    drawing: access
    text: "Built draft approval for teams: writers prepared posts, and only the account owner could approve them. On each approval, the server compared the user in the login token with the account's owner, and refused it if they did not match."
  - title: Keeping it running
    drawing: production
    text: "Was on call for production: traced bugs through the logs and the database, fixed them and repaired customer data. Added Sentry for error tracking, and a CI/CD pipeline that blocked a release if a test failed."
---
