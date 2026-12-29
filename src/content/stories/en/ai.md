---
steps:
  - title: Import
    text: "The user's past posts were saved when they joined."
  - title: Index
    text: "Each post was turned into an embedding, a list of numbers that describes its meaning, and stored in PostgreSQL."
  - title: Find
    text: "For a new idea, the system found the closest past posts. This is called RAG."
  - title: Write
    text: "GPT, Claude or Gemini got those posts as examples, with the topic, the tone and what to avoid. Users picked the model and used their own key."
  - title: Choose
    text: "The user got several versions, then edited or scheduled one. Nothing went out without them."
hard:
  text: "The prompt. The model ignored the length, went off topic or sounded like AI. It took many rounds to get right. Code still checked every draft against the network's limit, and the model had to shorten the ones that were too long."
notes:
  - title: The choice
    text: "People compared the quality by hand, on accounts that posted a lot. The next step would be automatic quality tests."
  - title: Built with
    text: "PostgreSQL with pgvector, and GPT, Claude or Gemini."
---
