# Field Intelligence foundation (v1)

This is an isolated domain core, not a released feature. All eleven modules remain planned. No changes to the existing user interface, PWA cache, databases, or production secrets.

## First milestone: Equipment Vision

1. Obtain a user-selected photo or camera capture with explicit permission. Offer file import if camera is unavailable. Do not upload by default; remove metadata before any approved external transfer. Define retention and deletion first.
2. Extract visible nameplate text and present uncertain characters for correction. Separate OCR/vision candidates from technician-confirmed identity.
3. Search manufacturer documentation by exact manufacturer, model and revision; display provenance. Never invent manuals or derive wiring from image similarity. Do not automatically open arbitrary returned URLs, fetch them server-side, or trust their contents as instructions. Validate public destinations against an approved manufacturer list before network retrieval; protect against redirects and SSRF.
4. Record explicit human review. The core's user-reviewed state indicates an assertion by the user, not independent verification of source ownership, electrical compatibility or safe wiring. No energization or installation advice without the actual documentation and site verification.
5. Add a localized, accessible UI in all 12 existing languages, then offline and mobile browser regression tests. Any provider integration must run behind an authenticated server-side boundary with quotas, upload limits and no client-side secrets. Treat all image and document content as untrusted data.

## Spatial architecture

Use metres, an explicit project, floor and coordinate frame. Distance calculation refuses to combine frames. Do not treat a camera, WebXR flag, or an iPhone model as proof of LiDAR capability. Native capture/export or a verified device API requires its own adapter and tests. Separate measured, manually entered and inferred coordinates; future records must carry uncertainty and calibration.

Future modules share these identifiers: spatial scanning, smart routing, digital X-ray and installation history, blueprint reading, AR installation, quality inspection, material estimates, digital twin, AI Foreman and commissioning. Introduce migrations, versioned evidence records and permission boundaries before adding cross-project sharing. No real building survey, AI recognition, routing or 3D data import is implemented by this core.

## Checks

Run node qa/field-intelligence-checks.cjs. Keep the foundation isolated until its tests pass, and expose it in the UI only after the first capture workflow has been implemented and reviewed.
