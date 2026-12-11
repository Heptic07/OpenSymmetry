# Architecture

## System shape

The MVP is a client-side React PWA with local persistence:

`UI components → feature state → domain services → IndexedDB repository`

Charts and muscle maps consume derived selectors, not raw UI state.

## Proposed modules

- `src/app`: routing, providers, global layout.
- `src/features/workouts`: active sessions, templates, completion logic.
- `src/features/exercises`: catalog, search, exercise details.
- `src/features/progress`: charts, personal records, muscle summaries.
- `src/features/settings`: preferences and data transfer.
- `src/domain`: types, calculations, validation, and pure business rules.
- `src/data`: seed catalog, repositories, import/export.
- `src/components`: shared UI primitives.

## Core entities

- `Exercise`: id, name, equipment, instructions, primary muscles, secondary muscles, media reference.
- `WorkoutTemplate`: id, name, exercise prescriptions, createdAt, updatedAt.
- `WorkoutSession`: id, templateId, startedAt, completedAt, exercises, notes.
- `LoggedSet`: id, reps, load, duration, distance, completedAt, notes.
- `MuscleLoad`: muscle id, volume, set count, last trained date.

## Data rules

- IDs are generated locally and stable across export/import.
- Dates are stored as ISO timestamps.
- Weight units and distance units are user preferences.
- Calculations are pure functions with unit tests.
- Import validates schema version before writing data.

## Persistence strategy

Use IndexedDB through a small repository adapter. Keep the domain independent from the browser so a future native client or server sync layer can reuse it.

## Testing strategy

- Unit: domain calculations and validation with Vitest.
- Component: important states and forms.
- End-to-end: create workout, log sets, finish, reload, inspect history with Playwright.
- Accessibility: automated checks plus keyboard and screen-reader review.
