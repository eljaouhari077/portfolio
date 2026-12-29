---
title: Hypefury
summary: Social media scheduling, 2019 to 2026. Senior engineer from 2023.
order: 1
parts:
  - title: The app
    drawing: app
    text: "I built the inbox, where users read and answered tweets, messages and mentions in one place. I also added live updates: when a post moved, every open page updated by itself."
  - title: Billing
    drawing: billing
    text: "I built the Stripe integration and the Paddle backend, running side by side for 10,000+ subscriptions. Payment messages can arrive twice or in the wrong order, so each one was checked and older ones were ignored."
  - title: Publishing
    drawing: publishing
    text: "I designed and built the system that sent thousands of posts a day to six networks. Each network had its own queue in PostgreSQL. After an unclear answer on a text post, it checked the user's latest posts before sending again."
  - title: Integrations
    drawing: integrations
    text: "I built most of the logins for the six networks. They renewed by themselves, and users got an email before one ran out for good. Our login library did not support Threads, so I patched it."
  - title: Team access
    drawing: access
    text: "I built the flow where a ghostwriter drafted and the owner approved. Accepted drafts were locked. Permissions were checked on the server, because hiding a button protects nothing."
  - title: AI writing
    drawing: ai
    text: "I built drafts that sounded like the user. The system found their closest past posts and gave them to GPT, Claude or Gemini as examples. Code then checked the length for each network."
  - title: Keeping it running
    drawing: production
    text: "I was on call. I traced failures through logs and the database, and repaired customer data. I added Sentry, and set up releases so that a failed test blocked them."
---

Before a big feature, developers brought me their plan. We fixed the problems <mark>before any code was written.</mark>

I mentored 3 developers, reviewed code and made many of the technical decisions on a team of 5 to 6.
