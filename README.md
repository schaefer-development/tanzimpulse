# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```bash
# create a new project in the current directory
npx sv create

# create a new project in my-app
npx sv create my-app
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```bash
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```bash
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.

## SEO

Each page returns its title and description as `seo` from its own load function
(`+page.ts` or `+page.server.ts`); seminar pages derive them from the CMS. The root layout
renders them as HTML metadata, including canonical URLs and social previews. The public site
URL and default preview image live in `src/lib/seo.ts`. Seminar URLs use `/workshop/<slug>` or `/ausbildung/<slug>`; other prefixes
redirect permanently to the matching URL.

The sitemap includes static pages and seminars that have not ended. Its seminar modification
dates come from the CMS; static pages omit `lastmod` when no reliable date is available.

`npm run build` runs `npm run check` and `npm test` first, so a page without `seo` metadata
fails the build. Run `npm run lint` separately.

## Matching the Netlify runtime

Netlify Functions run on AWS Lambda, which starts Node.js with `require()` of ES modules
disabled. `.npmrc` sets the same flags for npm scripts and `npx`. It replaces `NODE_OPTIONS` from
your environment. npm refuses to run with a Node.js version that does not match `devEngines` in
`package.json`; `mise install` installs the pinned one.

## End-to-end tests

`.github/workflows/test.yml` builds the site against a mock CMS, packages the server function
with Netlify's bundler and starts it on the official AWS Lambda image. `npm run test:e2e` then
requests pages and submits registrations. It only talks to these running services, so to run it
locally, follow the steps of the workflow first. Mails end up in
[Mailpit](https://mailpit.axllent.org), and hCaptcha is used with its public test keys.

`npm run preview` cannot replace these tests, because packages missing from the deployed function
are still found in the local `node_modules`.

## Dependency updates

`ncu` respects installed peer dependencies through `.ncurc.cjs`. TypeScript major upgrades
require compatible releases of both `svelte-check` and `typescript-eslint`.
Node type definitions receive updates within the runtime major configured in `.tool-versions`.
Nodemailer includes its own TypeScript declarations, so `@types/nodemailer` is not needed.
