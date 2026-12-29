export const home = {
  title: 'El Mahdi El Jaouhari, senior full-stack engineer',
  description:
    'Senior full-stack engineer in Agadir, Morocco. Open to remote senior full-stack roles, and available for freelance projects.',
  name: 'El Mahdi El Jaouhari',
  role: 'Senior full-stack engineer with 7+ years of experience, open to remote roles',
  previewRole: 'Senior full-stack engineer',
  previewAlt: 'El Mahdi El Jaouhari, senior full-stack engineer, above a line drawing of a small machine with a bar chart on its screen',
  headline: 'I build web products and keep them running.',
  availability: 'Open to remote senior full-stack roles. Also available for freelance projects.',
  projects: 'Projects',
  ai: {
    title: 'How I work with AI',
    intro: 'AI helps write the code. I make the decisions and check what could hurt a customer.',
    me: 'Me',
    steps: [
      { drawing: "question", title: "Question the plan", who: "Me and AI", text: "Before any code, an AI interviews me about the plan and looks for weak points. I make the decisions, and we write them down so nobody has to argue them again." },
      { drawing: "specify", title: "Write the spec", who: "Me and AI", text: "The spec says what the feature must do, using the same words as the rest of the project. Everything later is checked against it." },
      { drawing: "split", title: "Split and build", who: "AI", text: "The work is cut into small tickets. An agent builds one ticket at a time and writes its tests, so each change stays easy to read." },
      { drawing: "review", title: "Test and review", who: "AI", text: "Playwright runs the same checks every time. Another agent opens the app and tries unusual cases. Then different models review the code against the spec." },
      { drawing: "check", title: "Check the risky parts", who: "Me", text: "I check retries, payments, permissions and private data by hand. When the same mistake comes back, I turn it into an automatic check." },
    ],
  },
  tools: {
    title: 'Pick a tool',
    intro: 'See where I used it.',
    usedIn: 'Used in:',
    places: [
      { id: "app", name: "The app" },
      { id: "billing", name: "Billing" },
      { id: "publishing", name: "Publishing" },
      { id: "ai", name: "AI writing" },
      { id: "integrations", name: "Integrations" },
      { id: "access", name: "Team access" },
      { id: "production", name: "Keeping it running" },
      { id: "seera", name: "Seera" },
    ],
    list: [
      { name: "PostgreSQL", places: ["publishing", "billing", "ai", "access"], text: "It held the posts, the queues, the plans and the past posts the AI searched." },
      { name: "Node.js", places: ["publishing", "integrations", "billing"], text: "It ran the workers that published, and the Paddle backend." },
      { name: "TypeScript", places: ["publishing", "integrations"], text: "The publishing system and its links to six networks were written in it." },
      { name: "Vue and Nuxt", places: ["app"], text: "Vue 2 in the first product, then Vue 3 and Nuxt 3 in the second." },
      { name: "React and Next.js", places: ["seera"], text: "The resume editor, with its live preview." },
      { name: "RAG", places: ["ai"], text: "It found the user's closest past posts before the AI wrote." },
      { name: "Stripe and Paddle", places: ["billing"], text: "Two payment providers, running side by side." },
      { name: "Elasticsearch", places: ["app"], text: "It stored each post's daily numbers and searched the text." },
      { name: "Firebase", places: ["access", "app", "production"], text: "The first product ran on it: data, live updates and access rules." },
      { name: "AWS S3", places: ["integrations"], text: "Large files went there straight from the browser." },
      { name: "Playwright", places: ["production"], text: "It clicked through the app and caught what a change broke." },
      { name: "Sentry", places: ["production"], text: "It showed an error with what the user did just before." },
      { name: "GitHub Actions", places: ["production"], text: "It ran the tests and stopped a release if one failed." },
    ],
  },
  contact: {
    title: 'Talk to me',
    text: 'I live in Agadir, Morocco (UTC+1) and work remotely. I speak Arabic, French and English.',
  },
  notFound: {
    title: 'This page does not exist',
    text: 'The link may be old, or the address may have a typo.',
    link: 'Go to the home page',
  },
};

export const story = {
  open: 'See how it works',
  close: 'Close',
  hard: 'The hard part',
};
