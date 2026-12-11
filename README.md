# OpenSymmetry

[Open the live app](https://heptic07.github.io/OpenSymmetry/)

An open-source, subscription-free workout and muscle-training tracker inspired by the interaction patterns of modern gym log apps.

## Current status

**Phase 6 — v0.1.0 public preview.** The app logs strength workouts locally and supports history, progress summaries, and JSON backups of completed workouts. The Today dashboard includes labeled example metrics. The full exercise library, anatomical muscle maps, templates, and offline installation are future work. See [TESTING.md](TESTING.md) for verification coverage.

Run `npm ci` and then `npm run dev`. Open the URL printed in the terminal.

## Product principles

- Free to use, with no feature locked behind a subscription.
- Offline-first for logging workouts in a gym with unreliable connectivity.
- Clear visual feedback about trained muscle groups.
- Simple enough to use between sets.
- Open-source, documented, and welcoming to contributors.

## Development lifecycle

1. Discovery: define users, problems, constraints, and success metrics.
2. Product definition: approve the PRD and MVP scope.
3. UX and visual design: approve flows, layouts, colors, and accessibility rules.
4. Architecture: establish data models, state boundaries, and storage strategy.
5. Implementation: build in small vertical slices.
6. Verification: test behavior, accessibility, responsiveness, and data integrity.
7. Release: document the version, migration notes, and setup steps.
8. Feedback: collect issues and iterate through the backlog.

See the detailed documents in this repository for the working decisions.

## Planned stack

React, TypeScript, Vite, Tailwind CSS, Zustand, IndexedDB, Recharts, Vitest, and Playwright.

## License

MIT. See [LICENSE](LICENSE).
