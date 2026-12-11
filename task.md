# Development Plan and Task Board

## Phase 0 — Discovery and setup

- [x] Confirm product direction and free/open-source goal.
- [x] Create PRD, design, color, architecture, rules, memory, and version documents.
- [x] Define functional and non-functional requirements.
- [ ] Choose final name and license.
- [ ] Approve MVP scope.

## Phase 1 — Foundation

- [ ] Initialize React + TypeScript + Vite.
- [ ] Add Tailwind CSS, routing, linting, formatting, and test setup.
- [ ] Add application shell and responsive navigation.
- [ ] Add design tokens and typography.

## Phase 2 — Domain and persistence

- [x] Define strict domain types.
- [x] Add exercise seed catalog.
- [x] Implement local active-workout persistence as the first storage slice.
- [x] Upgrade storage adapter to IndexedDB with localStorage migration and fallback.
- [ ] Implement schema validation and migrations.
- [ ] Implement JSON export/import.

## Phase 3 — Workout logging

- [x] Create workout flow.
- [x] Log, edit, complete, and delete sets.
- [x] Save completed workouts to local history.
- [x] Validate stored history records before displaying them.
- [ ] Add rest timer and session persistence.
- [ ] Add templates.

## Phase 4 — Visual muscle tracking

- [ ] Create original front/back muscle map.
- [ ] Map exercises to muscle groups.
- [ ] Derive intensity from recent volume and frequency.
- [ ] Add accessible legend and text summary.

## Phase 5 — History and progress

- [x] Add history list and calendar.
- [x] Add muscle-group volume calculations.
- [x] Add progress overview and training coverage chart.
- [x] Add volume trend chart.
- [x] Add personal records.
- [x] Add 7-day and all-time filters.
- [ ] Add progress filters.

## Phase 6 — Quality and release

- [x] Add unit tests for analytics calculations.
- [ ] Add component and end-to-end tests.
- [x] Add JSON export and validated import.
- [ ] Run accessibility and responsive QA.
- [x] Add contributor and security documentation.
- [x] Choose and add the MIT License.
- [x] Add issue and pull-request templates.
- [x] Initialize Git repository.
- [ ] Publish v0.1.0 release candidate.

## Working method

Each task should move through: clarify → design → implement → test → review → document → mark complete.
