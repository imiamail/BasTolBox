# Navigation QA — 2026-12-17

Static scan of index.html, virtual-building.html, installation-studio.html, professional.html, learning-studio.html, hvac-academy.html and field-markup.html.

39 unique local HTML/JS/CSS targets found in literal quoted href/src attributes of anchor, script and link tags. All 39 are present in the 74-entry service worker PAGES set. This confirms list membership only, not successful fetches or working navigation. Dynamic links, hash destinations, unquoted attributes and external dependencies are outside this scan.

Release acceptance: verify all destinations load, Back/Home/Sections/Language/Top behave consistently, simulator gestures do not scroll the page, navigation preserves unsaved work and language, and mobile transitions avoid unexpected scroll jumps. Test browser history, deep links and offline launch separately.

No runtime changes. Actual browser navigation and HTTP status checks remain outstanding.
