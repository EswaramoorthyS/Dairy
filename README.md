# Create Hundred Bells Dairy

Scaffold the Hundred Bells Dairy Vite website from the public npm package:

```sh
npx create-hundred-bells-dairy@latest my-dairy-site
cd my-dairy-site
npm install
npm run dev
```

The package page will be at [npmjs.com/package/create-hundred-bells-dairy](https://www.npmjs.com/package/create-hundred-bells-dairy) after the first publish.

This is a website starter, not a reusable component library. It is a client-side marketing website
with animated farm scenes, the farm-to-door milk journey, products and a daily milk subscription.
There is no server.

## Stack

Vite, React, TypeScript (strict), React Router, CSS Modules, Motion (scroll animations),
Archivo variable font, Vitest + Testing Library, ESLint, Prettier.

## Scripts

| Command                | What it does                            |
| ---------------------- | --------------------------------------- |
| `npm run dev`          | Start the dev server on port 5173       |
| `npm run build`        | Type-check and build to `dist/`         |
| `npm run preview`      | Serve the built `dist/` folder          |
| `npm test`             | Run the tests once                      |
| `npm run test:watch`   | Run the tests in watch mode             |
| `npm run lint`         | Run ESLint                              |
| `npm run format`       | Format all files with Prettier          |
| `npm run format:check` | Check formatting without changing files |

## Folders

```
src/
  app/          routes, lazy-loaded inner pages
  components/
    brand/      logo mark
    layout/     Header, Footer, Layout
    scene/      animated SVG farm illustrations (preview them at /kit in dev)
    sections/   page sections, one folder per area:
                farm-tour/ and home/ (Home), farm/ (The farm), journey/ (Farm to door and
                Trace your pack), chiller/ and products/ (Products), smart/ (Smart farm),
                subscribe/ (Subscribe forms)
    ui/         Button, ButtonLink, Section, PageIntro, Field, ChoiceGroup, ErrorSummary,
                Container, Count
  data/         site content and the logic behind it: tour, board, products, farm, journey,
                trace codes, smart collars, subscribe plans and form checks
  hooks/        reduced motion, pause animations, element width, bell chime, scroll to #hash
  pages/        one file per page, with its tests
  styles/       design tokens and global CSS
  test/         test setup and helpers
```

Imports use the `@/` alias for `src/`, for example `import { site } from '@/data/site'`.

All farm details are sample content. Replace them in `src/data/` before publishing.

The forms (pincode check, milk plan, farm visit, contact) check what's typed and show a
confirmation, but nothing is sent: there is no server.

## Vercel

Import this GitHub repository into Vercel. `vercel.json` sets the build command, `dist` output
directory, and SPA route fallback for React Router deep links.

## Accessibility

- `src/app/a11y.test.tsx` runs axe-core on every page (colour contrast is checked in the browser,
  since jsdom has no layout).
- Focus rings come from the `--focus-ring` token: night on light backgrounds, brass-soft on dark
  ones. New dark areas need to set it.
- Looping animations stop with the OS "reduce motion" setting, and with the Pause animations
  button in the footer.

## Publishing

The package is prepared for the public npm registry. Publish it with `npm publish --access public`
after signing in to npm.

## License

MIT. See [LICENSE](LICENSE).
