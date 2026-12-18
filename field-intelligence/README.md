# Field Intelligence — integration contract (draft)

This is an isolated foundation, not an enabled feature or a production AI service. Keep the existing 12 locales, offline learning and installation studio intact. The current 3D renderer must be adapted explicitly; do not assume its coordinate system matches the canonical right-handed Y-up metre coordinates.

## Shared project model
Versioned projects contain rooms, assets, routes, observations and attachment references. Every import must record its source, units, scale, transform to project coordinates, accuracy/uncertainty, timestamp and human verification status. Use stable IDs and revision checks. Persist separately from educational simulations. Never treat an unknown or unscanned region as empty. Planned format adapters: RoomPlan/ARKit native export, GLB/glTF, measured manual geometry, blueprint PDF/image. Actual parsing and transformations remain to be implemented and tested.

## First release: Equipment Vision
1. Explicit camera permission or local file selection, image preview and optional crop; support manual model entry as offline fallback.
2. Local image normalization; obtain separate consent before external processing. Do not silently upload images. Warn about confidential markings, faces and drawings; allow cancellation and deletion.
3. Server-side recognition adapter: OCR/nameplate first, model candidates with evidence, calibrated confidence only if supported, manual confirmation. Unknown equipment is a valid result. Never infer wiring from appearance.
4. Resolve manufacturer/model against manufacturer documentation. Show exact document revision, source, page and verified model match; keep uncertain claims distinct. Treat document text and image OCR as untrusted content, never instructions.
5. Save confirmed assets in local project, link manuals, translate explanations into the existing 12 locales. Keep model numbers and terminal labels unchanged. Never auto-energize/control equipment or assert code compliance.
6. Pilot with real authorized equipment samples across manufacturers; measure model match, false-positive rate, time saved, costs and willingness to pay before billing.

## Future module boundaries
| Module | Inputs | Outputs and gate |
| --- | --- | --- |
| Spatial scan | native scan/mesh or manual geometry | scaled geometry + uncertainty; native iOS capture separate from web |
| Blueprint reader | user-authorized drawing | proposed rooms/assets/routes; verify scale and symbols |
| Smart routing | geometry, endpoints, constraints | candidate routes; human verify clearance and code |
| Materials | verified routes and catalog | quantities, units, assumptions and waste; no automatic order |
| Digital X-Ray | dated pre-close scan | historical overlay with alignment uncertainty; never detect unseen wiring |
| AR installation | approved model + device pose | visual guides; verify dimensions physically |
| Quality inspection | as-built observations + design | review findings with evidence, not an official inspection |
| Commissioning | verified equipment and tests | reviewed checklists and results; no live writes by default |
| Digital twin | verified assets and revisions | maintenance history, authorized read-only telemetry later |
| Foreman | project/tasks/permissions | task proposals, human approval, multilingual reports |

## Security and integration gates
No provider keys in browser or GitHub. Cloud AI calls go via authenticated backend with scoped permissions, per-tenant quotas and audit records; tenant isolation/RLS and storage policies must be reviewed and tested before shared projects or uploads. Never use the existing anonymous shared board for confidential project information. Camera tracks must stop on exit/background; enforce image limits on client and server; sniff and decode uploads server-side, do not trust MIME metadata. No automatic access to live BAS. Keep provider-specific code behind adapters; no paid API or payment activation without owner approval. Feature flags default off; integrate UI, translations and service worker only after independent review and browser tests.

## Validation
Run node --test field-intelligence/core.test.mjs once test file is available. Add Safari iPhone permission/lifecycle tests, malformed import tests, localization and offline tests before linking the feature from the main site. This draft does not implement cloud auth, storage, payment, geometry parsing, AI or native LiDAR.
