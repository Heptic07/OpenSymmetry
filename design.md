# Design Specification

## Experience direction

Calm, focused, athletic, and information-dense without feeling technical. The interface should feel useful during a workout: large controls, clear hierarchy, minimal typing, and immediate feedback.

## Primary navigation

- **Today:** current workout and quick start.
- **History:** completed workouts and calendar view.
- **Progress:** volume, frequency, personal records, and muscle balance.
- **Exercises:** searchable exercise library.
- **Settings:** data export/import, preferences, and accessibility.

## Core screens

### Dashboard

Current routine, last workout, weekly summary, muscle coverage, and a prominent “Start workout” action.

### Active workout

Sticky session header, exercise queue, set rows, large completion control, rest timer, notes, and finish action.

### Exercise detail

Original illustration or licensed asset, instructions, primary/secondary muscles, equipment, recent performance, and add-to-workout action.

### Progress

Time-range filter, volume chart, strength trend, personal records, and front/back muscle heatmap.

## Interaction rules

- Keep the primary action visible on small screens.
- Preserve unsaved input when navigating between exercises.
- Confirm destructive actions and provide undo where practical.
- Use text labels alongside icons for important actions.
- Respect reduced-motion preferences.

## Responsive breakpoints

- Mobile: one-column, bottom navigation, thumb-friendly controls.
- Tablet: two-column dashboard where useful.
- Desktop: sidebar navigation, wider charts, and split exercise/workout views.
