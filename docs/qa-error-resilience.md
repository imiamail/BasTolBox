# Error resilience QA

Static lexical scan (not AST analysis): premium-ui.js 0 catch / 0 empty; subject-library.js 7 / 7; field-markup.js 47 / 15; virtual-build-3d.js 18 / 3; learning-studio.js 5 / 2; professional-workspace.js 8 / 3. Total 85 catch occurrences, 30 empty catch bodies. Empty catches are not automatically defects: optional enhancements and storage preference fallbacks may deliberately ignore failures.

Prioritize user data operations: learning and professional storage helpers return false on write failure; verify every critical caller handles that result and never displays false success. Field markup has explicit error paths; test upload, export, backup, offline sharing and quota failure. 3D project parsing has projectInvalid feedback; test malformed and oversized input, WebGL unavailable, CDN failure and repeated start/stop. Test localization fallback when storage is unavailable. Check that failures in one feature do not disable navigation.

Use synthetic data and staging. Add localized actionable messages for critical failures; keep optional fallback paths quiet where appropriate. Do not log ownership tokens, personal data, drawings or credentials. Avoid blanket global error suppression. Test recovery and retry without duplicate writes or loss of unsaved work.

No runtime changes. Counts are lexical indicators only; actual fault injection and caller-level validation remain outstanding.
