# Portfolio

My portfolio site, live at [eljaouhari.dev](https://eljaouhari.dev). It shows the products I worked on and how I work with AI.

The line drawings move when they come into view. Three parts of the Hypefury project open into short stories that play by themselves, and you can take over and change things as they play. You can still read all the projects and stories without JavaScript, and with reduced motion on, the drawings stay still and the stories don't play by themselves. The dark theme follows your system until you pick one.

It is built with Astro, TypeScript and Tailwind CSS. The animations use CSS and plain browser scripts. The tests use Playwright.

## Run it

You need Node.js 22.23.4 or newer.

```sh
npm install
npm run dev
npm run check                     # checks the types
npx playwright install chromium   # once, for the tests
npm test                          # builds the site, then tests the build
```

Every push to `main` runs the type check and the tests in GitHub Actions. If they pass, the site is published to Cloudflare Pages.

The text is in `src/copy` and `src/content`, the drawings and stories in `src/components`, and the scripts that move them in `src/scripts`.

Questions? Write to me at [elmahdi@eljaouhari.dev](mailto:elmahdi@eljaouhari.dev).
