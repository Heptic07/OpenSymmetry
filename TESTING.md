# Testing and Release Readiness

## Automated checks

- `npm run lint` — TypeScript validation.
- `npm test` — domain and calculation tests.
- `npm run build` — production compilation.

## Manual QA checklist

- Start a workout on mobile and desktop.
- Refresh during an active workout and confirm the session returns.
- Edit reps and load, complete sets, and finish the workout.
- Confirm the workout appears in History and Progress.
- Confirm the app works after disabling network access.
- Test keyboard navigation and visible focus states.
- Test at narrow phone width, tablet width, and desktop width.
- Test light/dark OS preference and reduced-motion preference.
- Import malformed data and confirm existing data remains unchanged.

## Current evidence

- Backup regression tests cover JSON round-trips, malformed nested data, and duplicate IDs.
- Edge passed the workout flow at 320px and 1280px against the production preview. The tests cover keyboard entry, horizontal overflow, reload, completed history, progress, and Settings.
- Axe reported zero violations on the screens covered by those tests. Screen-reader use, physical devices, and other browser engines remain unverified.

To reproduce the browser checks, run `npx playwright install chromium`, `npm run build`, and `npm run test:e2e`. Set `PLAYWRIGHT_CHANNEL=msedge` in the shell to use installed Edge instead.

- Production build passes.
- Analytics unit tests are included for volume, set counts, muscle weighting, personal records, and day grouping.

## Release command sequence

```bash
npm run lint
npm test
npm run build
```

## Remaining release gates

- Add component and end-to-end tests.
- Perform a manual accessibility pass with a screen reader.
- Add import/export implementation and tests.
- Add original/licensed muscle illustrations and attribution.
- Create a clean Git repository and choose the final open-source license.
