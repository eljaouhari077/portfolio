---
steps:
  - title: Prepare
    caption: "One post, {count}."
    text: "Authors added a photo and picked the networks for each post."
  - title: Schedule
    caption: "It waits for its time."
    text: "The post waited until the time they chose."
  - title: Publish
    caption: "It's {time}. Each network gets its own copy."
    text: "When it was time, each network got its own copy."
  - title: Recover
    caption: "{network} is down. When it's back, its copy goes out by itself."
    text: "If a network was down, the other copies still went out. Hypefury tried that one again later."
station:
  post: Fresh bread
  networks: [X, LinkedIn, Instagram, Threads, Bluesky, TikTok]
  counts: [one network, two networks, three networks, four networks, five networks, six networks]
  down: Threads
  clock: Time to publish
  raise: "Raise the signal for {network}"
  sent: Sent
  waiting: Waiting
---
