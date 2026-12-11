# Versioning and Release Notes

## Version policy

Use Semantic Versioning: `MAJOR.MINOR.PATCH`.

- MAJOR: incompatible data or public API changes.
- MINOR: backward-compatible features.
- PATCH: backward-compatible fixes.

Persisted data schemas have their own migration version and must not be changed silently.

## Current version

**0.1.0** — first local-first preview, prepared for public release.

## Planned milestones

- `0.1.0`: local-first MVP with workout logging, exercise catalog, muscle map, history, progress, and import/export.
- `0.2.0`: templates, richer analytics, PWA install experience, and improved accessibility coverage.
- `1.0.0`: stable persisted schema, contributor documentation, and production release criteria met.

## Release checklist

- All MVP acceptance criteria pass.
- Tests and build pass in a clean checkout.
- Data export/import tested across the release.
- Accessibility and mobile QA completed.
- Changelog and migration notes updated.
- License and asset attributions included.
