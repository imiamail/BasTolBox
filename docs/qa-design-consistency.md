# Design consistency QA

Static CSS scan: premium-ui.css declares system font stack and uses --mb-radius, --mb-ink, --mb-muted. subject-library.css commonly uses 12/8/10px radii and #233747; academy-theme.css 9/18px and #173f34; learning-studio.css 12/20/8/10px and #203e5d; field-markup.css 12/10/16/14/20px and #163139; virtual-building inline styles 12/10/16/22/18px and --vb-ink. Literal dark media queries observed in subject-library and virtual-building; absence elsewhere does not establish lack of dark mode because shared styles may apply.

Proposed shared tokens: semantic surface, text, muted, border, accent, success, warning, danger; spacing scale 4/8/12/16/24/32px; radius 8/12/16/24px; system font stack; consistent focus, disabled, loading and pressed states. Use existing premium tokens where compatible rather than adding competing global variables. Keep technical diagram colors semantically meaningful. Preserve five bottom navigation actions, equal widths, safe-area padding and readable labels in all 12 languages. Test light/dark, RTL, iPhone Safari, Android, tablet and desktop; verify computed styles and contrast. Migrate incrementally with visual regression checks, not blanket overrides.

No CSS/runtime changes. Proposed token values are design recommendations, not approved implementation. No screenshots or computed styles tested.
