---
steps:
  - title: Idea
    caption: "It starts with an idea."
    text: "The author typed in an idea for a post."
  - title: Your style
    caption: "Similar old posts show how you write."
    text: "Hypefury found the old posts closest in meaning and gave them to the AI model as examples of how the author writes."
  - title: New post
    caption: "The new post sounds like you. If it's too long, it gets shortened."
    text: "The model wrote a new post. Code checked the length, and the model was asked to shorten a post that was too long. The author decided what went out."
ai:
  oldPosts: Old posts
  newPost: New post
  note: "Sample posts from a made-up baker, written in advance. No AI runs on this page."
  # {words} are the baker's own phrases, one per old post, in the same order in the new post. [words] get cut.
  ideas:
    - name: Fresh bread
      old:
        - "{5 am.} Twelve rye loaves, one sleepy baker."
        - "The sourdough {woke up in a good mood.}"
        - "Cinnamon buns at eight. {Come hungry.}"
      post: "{5 am.} The rye {woke up in a good mood.} [It doubled twice and pushed the lid right off the bowl.] {Come hungry.}"
---
