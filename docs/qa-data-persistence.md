# Data persistence QA — 2026-12-17

Observed storage contracts in client source:
- learning-studio.js: JSON localStorage prefix mybas.learning.
- professional-workspace.js: JSON localStorage prefix mybas.pro.
- field-markup.js: IndexedDB mybas.fieldmarkup version 1; localStorage mybas.markup.active, mybas.markup.displayName and mybas.markup.seen.*.
- Shared language preference: bas.language, also reflected in lang query parameter.

Preserve these contracts during redesign. Browser storage is origin-specific; changing domain does not automatically transfer local projects or progress. Do not clear localStorage or delete IndexedDB as a routine update or cache repair. Service worker cache cleanup is distinct from user data cleanup.

Staging acceptance tests: create sample drawing, notes, quiz progress and workspace entries; reload, close/reopen, switch languages, update service worker, and compare all data. Test storage denial/quota failures and ensure UI does not falsely report saved data. Test backup export/import with synthetic projects only; ownership keys are private. Verify a domain migration has an explicit export/import or authenticated migration plan before cutover. Test Safari browser and installed PWA separately. Avoid using real employee or client data for QA.

Static source review only. No user data accessed, exported, modified or deleted. Actual persistence, backup compatibility and cross-device synchronization remain unverified.
