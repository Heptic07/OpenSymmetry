# Software Requirements Specification

## 1. Scope

This document converts the product goals into testable software requirements for the OpenSymmetry MVP. Requirement IDs use `FR` for functional requirements and `NFR` for non-functional requirements.

## 2. Functional requirements

### Account and access

- **FR-001:** The app shall be usable without account creation or sign-in.
- **FR-002:** The app shall retain user data after page reload and browser restart.
- **FR-003:** The app shall allow the user to reset local data after explicit confirmation.

### Exercise library

- **FR-010:** The app shall provide searchable exercises with equipment, instructions, primary muscles, and secondary muscles.
- **FR-011:** The user shall be able to filter exercises by muscle group and equipment.
- **FR-012:** The user shall be able to create custom exercises.
- **FR-013:** Exercise media shall use original or openly licensed assets with attribution where required.

### Workout logging

- **FR-020:** The user shall be able to start a workout from a blank session or template.
- **FR-021:** The user shall be able to add, remove, reorder, and replace exercises.
- **FR-022:** The user shall be able to record sets with reps, load, duration, distance, and notes as appropriate.
- **FR-023:** The user shall be able to complete, edit, or delete a set.
- **FR-024:** The app shall show previous performance for the selected exercise when available.
- **FR-025:** The app shall provide a startable, pausable, resettable rest timer.
- **FR-026:** The app shall preserve an active workout after refresh or browser close.
- **FR-027:** The user shall be able to finish, cancel, or resume an active workout.
- **FR-028:** The app shall warn before discarding unsaved workout data.

### Templates

- **FR-030:** The user shall be able to save, edit, duplicate, rename, and delete workout templates.
- **FR-031:** Templates shall support exercise order and optional target sets, reps, and load.

### Muscle tracking

- **FR-040:** The app shall map exercises to one or more muscle groups.
- **FR-041:** The app shall calculate muscle-group set count and training volume from completed workouts.
- **FR-042:** The app shall display front and back muscle illustrations with intensity levels.
- **FR-043:** The app shall provide an equivalent text summary of the muscle map.
- **FR-044:** The user shall be able to select a muscle-tracking time range.

### History and progress

- **FR-050:** The app shall list completed workouts with date, duration, exercises, and total volume where applicable.
- **FR-051:** The user shall be able to open, edit, duplicate, or delete completed workouts.
- **FR-052:** The app shall calculate personal records from logged performance.
- **FR-053:** The app shall display charts for volume, frequency, and selected exercises.
- **FR-054:** The user shall be able to filter progress by exercise, muscle group, and time range.

### Data portability and settings

- **FR-060:** The user shall be able to export workouts, templates, settings, and custom exercises as versioned JSON.
- **FR-061:** The user shall be able to import a valid exported JSON file.
- **FR-062:** Invalid import shall report errors without partially overwriting existing data.
- **FR-063:** The user shall be able to select weight and distance units.
- **FR-064:** The app shall support light/dark theme preference and reduced-motion preference.

## 3. Non-functional requirements

### Usability and accessibility

- **NFR-001:** A new user shall be able to log a first set within 60 seconds without instruction.
- **NFR-002:** A returning user shall be able to resume the last workout within 10 seconds.
- **NFR-003:** Core logging actions shall require no more than three primary interactions after exercise selection.
- **NFR-010:** The MVP shall target WCAG 2.2 AA.
- **NFR-011:** All interactive controls shall be keyboard accessible with visible focus states.
- **NFR-012:** Controls shall have accessible names and status shall not rely on color alone.
- **NFR-013:** The muscle map shall have an equivalent text summary.

### Performance

- **NFR-020:** The production app should become interactive within 3 seconds on a typical mid-range mobile device.
- **NFR-021:** Logging a set shall update visible state within 100 milliseconds under normal local conditions.
- **NFR-022:** Exercise search shall return visible results within 200 milliseconds for the seeded catalog.

### Reliability and data integrity

- **NFR-030:** Completed workout data shall survive reload, browser restart, and network loss.
- **NFR-031:** Persistence failures shall produce a user-visible message.
- **NFR-032:** Persisted schema changes shall use explicit migrations.
- **NFR-033:** Import shall be atomic; invalid input shall not modify existing data.

### Security and privacy

- **NFR-040:** The MVP shall not require personal identity data.
- **NFR-041:** Workout data shall remain local unless the user explicitly exports or shares it.
- **NFR-042:** No analytics or third-party data sharing shall occur by default.
- **NFR-043:** Dependencies shall be reviewed for known vulnerabilities before release.

### Compatibility and maintainability

- **NFR-050:** The app shall support current Chrome, Edge, Firefox, and Safari versions where PWA APIs permit.
- **NFR-051:** The interface shall support phone, tablet, and desktop layouts.
- **NFR-052:** Domain logic shall be separated from UI and browser persistence.
- **NFR-053:** Complex calculations and public modules shall have tests or clear documentation.
- **NFR-054:** The project shall provide reproducible install, test, build, and development commands.

## 4. Priority and traceability

Requirements are **Must**, **Should**, or **Could**. Every implementation task should reference requirement IDs, and every test should verify one or more requirements. A release is incomplete while any Must requirement lacks evidence from automated tests or documented manual verification.
