# UI maintenance handoff — 2026-12-17

Scope: documentation only. No runtime, database, service worker, or deployment configuration changes.

## Observed in index.html
- Multiple mobile `@media(max-width:720px)` rules assign different column counts to `nav` (3, then 4, then 3). The cascade is order-dependent. Consolidate only after checking all navigation modes and screenshots.
- The welcome image is embedded as a large encoded data URI. Consider extracting it into a versioned local asset, preserving appearance, dimensions, accessibility text and offline availability. Measure before and after; do not assume a performance gain.
- The precision label and `select#prec` are separate elements; the select has an English aria-label. Check translated accessible names and explicit label association.

## Regression acceptance checklist
- iPhone Safari: portrait and landscape; no horizontal overflow or unexpected scroll jumps during navigation.
- Bottom navigation: Back, Home, Sections, Language, Top; consistent sizes and accessible names.
- All 12 existing languages; English technical terms retained where needed; RTL layout where applicable.
- Light/dark themes, keyboard focus, reduced motion, touch targets.
- Preserve calculators, lessons, formulas, progress, drawing data and existing offline behavior.
- Simulator: camera gestures must not scroll the surrounding page while interacting with the model; normal page scrolling must remain available outside it.
- Workspace: verify permissions and data isolation before changing sharing or editing behavior.

## Deferred to main implementation agent
Architecture changes, 3D engine, authentication, database policies, global CSS consolidation, asset migration and service-worker cache changes. Do not overwrite concurrent work. Use small reviewed commits and browser regression checks.

This is a static source review of a portion of index.html, not a completed browser audit or a claim that the listed potential issues reproduce on every device.
