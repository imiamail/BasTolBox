# Mobile accessibility QA

Static scan: premium-ui.css has 2 :focus-visible occurrences and 1 prefers-reduced-motion occurrence; subject-library.css 7 and 2; virtual-building.html 4 and 2; field-markup.css 7 and 1. These counts indicate existing support, not conformance. Several CSS declarations use 32–42px dimensions; inspect actual interactive hit areas rather than treating icon dimensions as button sizes. Virtual building viewport permits zoom. Field markup contains both touch-action:none and manipulation; verify restrictions remain scoped to the drawing surface.

Acceptance: prefer 44x44 CSS pixel touch areas for primary controls; verify keyboard focus, accessible names for icon-only buttons, contrast in both themes, text scaling, reduced motion, and RTL Arabic/Urdu layouts. Test 320/390/430 CSS pixel portrait widths and landscape, safe-area insets, keyboard opening, modal focus return, and no accidental page scroll during canvas gestures. Preserve browser zoom outside interactive canvas. Confirm five navigation buttons remain usable without horizontal overflow. Check screen reader announcements for save/error states.

No runtime changes. Computed hit areas, contrast, screen reader behavior and actual device tests remain unverified.
