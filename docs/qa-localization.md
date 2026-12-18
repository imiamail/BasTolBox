# Localization QA — 2026-12-17

Static checks against main:
- professional-locales.js: parsed MB_PRO_TEXT, 44 entries, each has exactly 11 nonempty string translations. This is structural validation, not linguistic review.
- premium-ui.js: section/home dictionary contains en, ru, uk, fr, es, ar, hi, pa, ur, tl, zh-CN, zh-TW.
- hvac-locales.js: MB_HVAC_LOCALES contains fund with ten locale keys (uk, fr, es, ar, hi, pa, ur, tl, zh-CN, zh-TW), each with seven entries. English and Russian may be supplied elsewhere; inspect HVAC data and resolver before declaring missing translations.

Acceptance: preserve English as source; verify locale index order across producers and consumers; test language persistence and navigation on every page; verify RTL for Arabic/Urdu, technical English terms in parentheses where appropriate, translated accessible labels, no clipping or overflow, and unchanged quiz answer indices. Never silently substitute an unrelated locale. Keep legal information in English per project requirements.

No runtime changes. Browser and linguistic validation remain outstanding.
