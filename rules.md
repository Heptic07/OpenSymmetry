# Engineering Rules

## General

- Keep the app subscription-free and usable without an account.
- Prefer small, reviewable changes over broad rewrites.
- Do not copy proprietary Symmetry branding, source code, illustrations, or text.
- Record meaningful decisions in `memory.md`.

## TypeScript and React

- Use strict TypeScript; avoid `any`.
- Keep business calculations out of JSX.
- Prefer feature folders and colocated tests.
- Use accessible semantic HTML before adding ARIA.
- Components should have one clear responsibility.

## Data safety

- Never silently discard unsaved workout data.
- Validate all imported data.
- Use migrations when persisted schemas change.
- Confirm destructive actions.

## UI and accessibility

- Keyboard access is required for every action.
- Maintain visible focus states.
- Meet WCAG 2.2 AA contrast targets.
- Do not use color as the only status indicator.
- Respect reduced motion and touch target guidance.

## Git and contributions

- Use conventional commit style where practical: `feat:`, `fix:`, `docs:`, `test:`, `refactor:`.
- Each feature should include tests and documentation updates when relevant.
- Pull requests must explain behavior, testing, and screenshots for UI changes.
