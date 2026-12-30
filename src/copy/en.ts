export const home = {
  title: 'El Mahdi El Jaouhari, senior full-stack engineer',
  description:
    'Senior full-stack engineer in Agadir, Morocco. Open to remote roles and freelance projects.',
  name: 'El Mahdi El Jaouhari',
  role: 'Senior full-stack engineer with 7+ years of experience, open to remote roles',
  nav: { label: 'On this page', ai: 'How I work with AI', tools: 'Tools', contact: 'Contact', cv: 'CV', cvLabel: 'CV (PDF)' },
  previewRole: 'Senior full-stack engineer',
  previewDetails: ['7+ years of experience', 'Open to remote roles', 'eljaouhari.dev'],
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
      { id: "app", name: "The dashboard" },
      { id: "billing", name: "Billing" },
      { id: "publishing", name: "Publishing" },
      { id: "ai", name: "AI writing" },
      { id: "integrations", name: "Integrations" },
      { id: "access", name: "Team access" },
      { id: "production", name: "Keeping it running" },
      { id: "seera", name: "Seera" },
    ],
    list: [
      { name: "TypeScript", places: ["app", "billing", "publishing", "ai", "integrations"], text: "Used from the screens to the workers that published." },
      { name: "Node.js", places: ["publishing", "integrations", "billing"], text: "It ran the workers that published, and the Paddle backend." },
      { name: "PostgreSQL", places: ["publishing", "billing", "ai", "access"], text: "It held the posts, the queues, the plans and the past posts the AI searched." },
      { name: "Vue and Nuxt", places: ["app"], text: "The screens were built with Vue 2, Vue 3 and Nuxt 3." },
      { name: "React and Next.js", places: ["seera"], text: "The resume editor, with its live preview." },
      { name: "RAG", places: ["ai"], text: "It found the user's closest past posts before the AI wrote." },
      { name: "Stripe and Paddle", places: ["billing"], text: "Two payment providers, running side by side." },
      { name: "Elasticsearch", places: ["app"], text: "It stored each post's daily numbers and searched the text." },
      { name: "Firebase and Google Cloud", places: ["access", "app", "production"], text: "They handled data, live updates, access rules and logs." },
      { name: "AWS S3", places: ["integrations"], text: "Large files went there straight from the browser." },
      { name: "Docker", places: ["production"], text: "It ran the test environment for Playwright." },
      { name: "Playwright", places: ["production"], text: "It clicked through the app and caught what a change broke." },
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

export const resumeDemo = {
  title: 'Try the editor',
  hint: 'This is a small copy, with an invented person. Move the sections and fix what is underlined.',
  up: 'Move {section} up',
  down: 'Move {section} down',
  moved: '{section} is now number {place}.',
  score: 'Score',
  name: 'Your Name',
  role: 'Web developer',
  sections: [
    { title: 'Summary', line: '', weak: { button: 'Add a summary', before: 'No summary yet', after: 'Web developer with four years in online shops. Likes fast pages and clear forms.' } },
    { title: 'Experience', line: 'Web developer, Corner Shop, 2018 to 2022', weak: { button: 'Give details', before: 'Worked on the website.', after: 'Rebuilt the checkout, so customers could pay in two steps, not five.' } },
    { title: 'Skills', line: 'HTML, CSS, JavaScript', weak: { button: 'Fix the spelling', before: 'Project managment', after: 'Project management' } },
  ],
};
