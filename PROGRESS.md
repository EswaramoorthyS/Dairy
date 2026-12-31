# Hundred Bells Dairy: progress

## Decisions

- Vite + React + TypeScript (strict), npm, CSS Modules, React Router (v8, `react-router` package), Prettier, Vitest + Testing Library, `@/` alias.
- Brand: Hundred Bells Dairy. Folder renamed from `MyTestApp` to `hundred-bells-dairy`.
- Look: palette from the milking hours (night `#1B2440`, sky `#CFE3EE`, milk `#F8FAFB`, pasture `#2E6B45`, brass `#C8962E`, ink `#142019`). Archivo variable font, wide cut (125%) for headings.
- Illustrations: hand-built animated SVG React components, no photo assets.
- Motion: CSS keyframes for loops, `motion` for scroll effects. Respect prefers-reduced-motion.
- Pure front end: forms work only in the browser, nothing is sent anywhere.

## Phases

- [x] Phase 1: scaffold, header, footer, routes, tests (12 passing), lint, build
- [x] Phase 2: animated illustration set in `src/components/scene/` (Cow x3 coats with bells/graze/walk, Worker, Vet, MilkVan, FeedTruck, MilkingMachine, MilkCan, MilkPacket x4, Barn, DairyPlant, WindTurbine, Pond, Tree, HayBale, FeedTrough, GrassTuft). Dev-only review page at `/kit`. 57 tests passing.
- [x] Phase 3: Home page. Pinned scroll tour (7 stages, every half hour from 4:00 to 7:00 AM, sky and clock follow the scroll, timeline rail, still-list version for reduced motion), "This morning on the farm" board (count-up readings, van departures table), "Fresh today" chiller shelf, subscribe band with a bell that rings. 85 tests passing.
- [x] Phase 4: The farm (aerial map with pins, meet the herd, team, care day), Farm to door (six steps with a scroll-driven van, Trace your pack at `#trace`), Products (chiller with 3 shelves, 7 new dairy drawings, catalogue at `/products#<id>`), Smart farm (smart bell diagram, cow monitor with chewing chart and vet alerts, sensor milking, sun/dung/water loop), Subscribe (pincode check with van routes, milk plan with live price, farm visit booking, contact form; all browser only). Inner pages lazy-load. 164 tests passing.
- [x] Phase 5: accessibility and responsive polish. Focus ring token (night on light, brass-soft on dark), darker input borders, milk links on pasture, site-wide Pause animations toggle in the footer (remembered), focus moves to the page after navigation, required fields marked, chewing chart sized to its box, van easing off under reduced motion, choice cards fill their row, library chunks split out (no build warning). axe-core tests on every page plus form, footer and route-focus tests. 188 tests passing.

## Current step

All 5 phases done (2026-12-27). Nothing committed: the folder isn't a git repo.

Changes after phase 5 (2026-12-30), all checked in the browser, 194 tests passing:

- Milking moved to 4:00 AM across the site (headline "Milked at 4. On your doorstep by 7.", tour, Farm to door, Trace batches, The farm page).
- Tour stages every half hour (4:00 to 7:00) with a new 6:30 "Into the city, still cold" stage and a `TownStreet` drawing. The tour road spans from the vans stage to the end. The timeline rail becomes an equal-width grid below 34rem.
- Hero headline: one sentence per line, last two words kept together (`.keepTogether`).
- Cheese drawing is now a wedge with holes on a board, with a label flag.
- The farm page: "How we use the 40 acres" (40-square field plan with legend and land-care facts, on the new `meadow` section tone) above "A day for the herd", and "The farm through the year" (season strip with the current month marked, four seasons) below it.

Possible next steps, if wanted: real photos or content, a backend for the forms, deployment, a manual screen reader pass (VoiceOver), and Lighthouse runs on the built site.

## Notes for later phases

- Animated parts: outer `<g transform="translate(joint)">`, inner `<g className>` animated around 0,0. Never put a CSS animation on an element that also has an SVG `transform` attribute (CSS wins and the position is lost).
- `delay` prop sets `--delay` (negative) so herds don't move in sync.
- Vehicles face right; cows can `flip`. All drawings stand on the bottom edge of their viewBox.
- Tour: stage widths and shifts are motion values measured with a ResizeObserver; CSS vars `--stage-w` and `--far-shift` are written by ref, not state. Stage scenes are placed in % of the stage (`Place`).
- `Count` writes the number straight to the DOM during the count-up and keeps the final value in a visually-hidden span for screen readers.
- `--footer-gap` and `--footer-hills-h` tokens: the last home section runs under the footer hills with a negative margin, so the hills rise from its colour.
- Product links go to `/products#<id>`. Each catalogue entry is an `article` with that id and `tabIndex={-1}`. `:target` doesn't update with pushState, so the highlight uses `data-targeted`.
- Hash links: use React Router `Link` (not plain `<a href="#x">`) and call `useScrollToHash()` on the page, because lazy pages aren't rendered yet when scroll restoration runs.
- Lazy pages live in `src/app/lazyPages.ts` (fast refresh needs a file that exports only components).
- Forms: `Field` and `ChoiceGroup` take an optional `id` so `ErrorSummary` can link to them. After a failed submit, `flushSync` then focus the summary; after success, focus the thank-you heading. Checks live in `src/data/subscribe.ts` so they're unit tested.
- `nameInSentence()` lower-cases product names mid-sentence but keeps codes like A2. Frequencies have a `phrase` for the same reason (Monday stays capitalised).
- The chewing chart uses `#bf8c28` for bars: brass `#c8962e` failed the dataviz lightness check on the night background.
- The Subscribe page ends with the sky "Visit the farm" section running under the footer hills (`.toHills`).
- Focus rings use `--focus-ring` (tokens.css). Any new dark area must set `--focus-ring: var(--c-brass-soft)`; a light card inside a dark area sets it back to `var(--c-night)`. Inputs and choices use `--c-control` for their border (3:1 or more).
- Contrast was checked with a small script (WCAG formula with alpha blending) because axe can't read colours over gradients. Key results: muted ink 6 to 7.9:1 on light, brass-soft 10.5:1 on night, milk 6.1:1 on pasture, brass-soft on pasture only 4.3:1 (so not used for text there).
- Pause animations: `useAnimationsPaused` (localStorage key `hundred-bells:animations-paused`) toggles `scene-paused` on `<html>`, which pauses every CSS animation. The `/kit` button uses the same setting.
- `useElementWidth` measures a box with a ResizeObserver; the chewing chart uses it so one SVG unit is one pixel. In tests it returns the fallback (600) unless a test stubs ResizeObserver.
- Production check: `hundred-bells-dairy-build` in `testApps/.claude/launch.json` serves `dist/` on port 4173 (run `npm run build` first).

## Blockers

None.
