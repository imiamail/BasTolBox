# PWA and offline regression checklist

Static review of manifest.webmanifest and sw.js, 2026-12-17. No runtime changes.

## Findings
- Manifest declares standalone display, relative start URL/scope and PNG/SVG icons. Actual icon dimensions and iOS installation have not been verified.
- Service worker precaches PAGES using cache.addAll; a failed required asset request can reject installation. Verify every listed URL returns success before release.
- Babylon.js 8.0.0 is cached after successful first use, so a fresh offline installation cannot be assumed to support the 3D engine before that first online load.
- Markup JS/CSS use special versioned cache keys. Preserve their compatibility when changing revisions.
- Current fetch strategy is network-first for listed local assets. Check offline fallback and online update behavior independently.

## Manual acceptance tests
1. Fresh Safari visit on iPhone; Add to Home Screen; launch from icon and verify standalone appearance.
2. Save offline; verify success indication only after precache completes.
3. Enable airplane mode; reopen Home, calculators, Academy, markup and simulator. Record any failures separately.
4. Test simulator offline both before and after its first successful online 3D load.
5. Restore connection; publish a test revision in a staging environment; verify update without losing locally stored projects or learning progress.
6. Simulate a missing precache asset in staging; verify the previous working release remains usable and error feedback is clear.
7. Verify all 12 languages and both themes after relaunch.

Do not change cache strategy, version constants or storage schemas during unrelated UI work. Browser execution and asset existence checks remain outstanding.
