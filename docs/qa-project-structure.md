# Project structure QA

Service worker PAGES snapshot: 74 entries, no exact duplicate paths; 11 HTML pages, 42 JavaScript files, 8 CSS files, 13 other entries. This is a precache inventory, not a complete repository tree. Modules span virtual building, academy, professional workspace, field markup, localization and shared UI.

Limited lexical ID scan before first script tag: index 8, virtual-building 73, installation-studio 7, professional 54, learning-studio 11, hvac-academy 11, field-markup 82. No duplicate literal IDs within these scanned prefixes. This does not cover markup after scripts or dynamically generated DOM.

Before removing any file, inspect complete repository tree and references from HTML, dynamic loaders, service worker, CSS, manifest, translations, tests and hosting config. Check global function collisions and shared UI ownership in actual browser; distinguish intentional repeated implementations from dead code. Do not remove apprenticeship or language assets during unrelated redesign. Coordinate cleanup with active contributors and use small reviewed commits. No files removed, no runtime changes. Unused assets and complete duplicate detection remain unverified.
