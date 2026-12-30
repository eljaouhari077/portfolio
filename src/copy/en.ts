export const home = {
  title: 'El Mahdi El Jaouhari, senior full-stack engineer',
  description:
    'Senior full-stack engineer in Agadir, Morocco. Open to remote roles and freelance projects.',
  name: 'El Mahdi El Jaouhari',
  role: 'Senior full-stack engineer with 7+ years of experience, open to remote roles',
  nav: { label: 'On this page', projects: 'Projects', ai: 'How I work with AI', aiShort: 'AI workflow', tools: 'Tools', contact: 'Contact', cv: 'CV', cvLabel: 'CV (PDF)', color: 'Change the main color', toDark: 'Switch to dark theme', toLight: 'Switch to light theme' },
  previewRole: 'Senior full-stack engineer',
  previewDetails: ['7+ years of experience', 'Open to remote roles', 'eljaouhari.dev'],
  previewAlt: 'El Mahdi El Jaouhari, senior full-stack engineer, above a line drawing of a small machine with a bar chart on its screen',
  headline: 'I build web products and keep them running.',
  availability: 'I\'m open to remote senior full-stack roles and freelance projects.',
  projects: 'Professional projects',
  ai: {
    title: 'How I work with AI',
    intro: 'I use Claude Code, Codex and Antigravity. I decide what ships.',
    steps: [
      { title: 'Plan', text: 'I set the requirements and the base architecture. Then AI questions me until the plan holds up.' },
      { title: 'Split', text: 'I break the plan into small tickets that are easy to review.' },
      { title: 'Build', text: 'For each ticket, AI writes failing tests first, then the code that makes them pass.' },
      { title: 'Review', text: 'Several other models check the change against the spec and the rest of the app.' },
      { title: 'QA', text: 'An AI agent tries the feature in the app and checks the edge cases.' },
      { title: 'Ship', text: 'I review the change and test the risky parts myself, especially anything I can\'t undo.' },
    ],
    // The small phone drawing has room for one short word per stop.
    tracks: {
      plans: ['v1', 'v2', 'v3'],
      tickets: ['Choose columns', 'Create the file', 'Email the link', 'Delete old files'],
      fails: 'fails',
      passes: 'passes',
      reviewed: ['3 reviews', 'fine'],
      problem: ['1 problem', 'problem'],
      works: 'works',
      shipped: 'shipped',
    },
    regular: {
      title: 'From time to time',
      jobs: [
        { title: 'Improve the architecture', text: 'I ask AI which parts of the code are getting hard to change, then choose what to improve.' },
        { title: 'Audit the security', text: 'An agent checks the whole codebase for problems with sign-in, permissions and private data.' },
        { title: 'Learn from past sessions', text: 'When AI keeps making the same mistake, I add an automatic check and remove the written rule it replaces.' },
      ],
    },
  },
  tools: {
    title: 'Pick a tool',
    intro: 'See where I used it.',
    usedIn: 'Used in:',
    places: [
      { id: "app", name: "User interface" },
      { id: "billing", name: "Billing" },
      { id: "publishing", name: "Publishing" },
      { id: "ai", name: "AI writing" },
      { id: "integrations", name: "Integrations" },
      { id: "access", name: "Team access" },
      { id: "production", name: "Keeping it running" },
      { id: "seera", name: "Seera" },
    ],
    list: [
      { name: "TypeScript", places: ["app", "billing", "publishing", "ai", "integrations"], text: "I used TypeScript for the interface and the services behind it." },
      { name: "Node.js", places: ["publishing", "integrations", "billing"], text: "I built the publishing service and the Paddle backend with Node.js." },
      { name: "PostgreSQL", places: ["publishing", "billing", "ai", "access"], text: "I used PostgreSQL for scheduling, subscriptions and finding similar posts." },
      { name: "Vue and Nuxt", places: ["app"], text: "I built Hypefury's interface with Vue and Nuxt." },
      { name: "React and Next.js", places: ["seera"], text: "I built Seera's resume editor and live preview with React and Next.js." },
      { name: "RAG", places: ["ai"], text: "I used RAG to give the model examples from each author's past work." },
      { name: "Stripe and Paddle", places: ["billing"], text: "I kept both providers running so existing customers could stay on Stripe." },
      { name: "Elasticsearch", places: ["app"], text: "I used Elasticsearch for post search and analytics." },
      { name: "Google Cloud", places: ["access", "app", "production"], text: "I used Google Cloud and Firebase for live updates, access control and production monitoring." },
      { name: "Serverless", places: ["publishing"], text: "I used serverless functions to publish posts, so a small team had no servers to manage." },
      { name: "AWS S3", places: ["integrations"], text: "I used S3 for large media uploads." },
      { name: "Docker", places: ["production"], text: "I ran browser tests in Docker." },
      { name: "Playwright", places: ["production"], text: "I tested tasks like signing in and scheduling a post." },
      { name: "GitHub Actions", places: ["production"], text: "I set up GitHub Actions to block releases when tests failed." },
    ],
  },
  contact: {
    title: 'Talk to me',
    cv: 'Open my CV (PDF)',
    badge: 'Senior full-stack engineer',
    text: 'I work remotely from Agadir, Morocco (UTC+1). I speak Arabic, French and English.',
  },
  notFound: {
    title: 'Page not found',
    text: 'Check the address or try the home page.',
    link: 'Back to the home page',
  },
};

export const story = {
  open: 'See how it works',
  close: 'Close',
  hard: 'The hard part',
};

export const resumeDemo = {
  title: 'Try the editor',
  hint: 'Reorder the sections and fix the underlined text in this sample resume.',
  up: 'Move {section} up',
  down: 'Move {section} down',
  moved: '{section} moved to position {place}.',
  score: 'Score',
  name: 'Your Name',
  role: 'Web developer',
  sections: [
    { title: 'Summary', line: '', weak: { button: 'Add a summary', before: 'No summary yet', after: 'Web developer with four years of experience building online stores.' } },
    { title: 'Experience', line: 'Web developer, Corner Shop, 2018 to 2022', weak: { button: 'Give details', before: 'Worked on the website.', after: 'Cut checkout from five steps to two.' } },
    { title: 'Skills', line: 'HTML, CSS, JavaScript', weak: { button: 'Fix the spelling', before: 'Project managment', after: 'Project management' } },
  ],
};
