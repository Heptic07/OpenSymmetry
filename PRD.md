# Product Requirements Document

## 1. Product

**Working name:** OpenSymmetry  
**Purpose:** Help people record strength workouts and understand which muscles they train over time, without subscription barriers.

## 2. Problem

Many workout trackers are either difficult to use during a session, hide useful history behind subscriptions, or show muscle information as an afterthought. Users need a quick, private, visual way to log training and see balance and progress.

## 3. Target users

- Beginners who need structure and exercise guidance.
- Intermediate lifters who want reliable set, rep, and load history.
- Open-source users who want local ownership of their data.

## 4. MVP goals

- Start or resume a workout in a few taps.
- Log exercises, sets, reps, weight, duration, and notes.
- Show the primary and secondary muscles trained by an exercise.
- Display front and back muscle illustrations with training intensity.
- Review workout history and personal records.
- Work offline and persist data locally.
- Export and import workout data as JSON.

## 5. Non-goals for MVP

- Social feeds, messaging, payments, subscriptions, wearable integrations, medical advice, and automated injury diagnosis.
- AI-generated training plans. A later version may add optional, transparent recommendations.

## 6. Core user stories

1. As a user, I can create a workout from a template or from scratch.
2. As a user, I can quickly record a completed set and see the next set.
3. As a user, I can see which muscles an exercise targets.
4. As a user, I can review volume, frequency, and personal records.
5. As a user, I can edit or delete mistakes.
6. As a user, I can export my data and restore it on another device.

## 7. Success metrics

- A new user can log the first set within 60 seconds.
- A returning user can resume the last workout within 10 seconds.
- All core logging actions work without network access.
- No workout data is lost after reload or browser restart.
- Keyboard navigation and readable contrast meet WCAG 2.2 AA targets.

## 8. MVP acceptance criteria

- Dashboard, workout session, exercise detail, history, progress, and settings screens exist.
- A complete workout can be created, saved, edited, and deleted.
- Muscle heatmap updates from logged exercises.
- Empty, loading, success, and error states are designed.
- Tests cover workout calculations, persistence, import/export, and key user flows.

## 9. Detailed requirements

The complete functional and non-functional requirements are maintained in [requirements.md](requirements.md). Stable IDs allow design decisions, implementation tasks, and tests to be traced back to product intent.
