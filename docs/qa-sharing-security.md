# Sharing security QA — 2026-12-17

Static client review only; no live security testing or backend changes.

Observed in field-markup.js: no literal innerHTML or insertAdjacentHTML occurrences; textContent is used for DOM text; ownerToken uses crypto.getRandomValues with 32 bytes; backup warning explicitly mentions private drawings and ownership keys; image normalization rejects files over 30 MiB and limits output dimensions. These observations do not establish backend security.

Before commercial use, verify in an isolated test environment:
- Anonymous viewers cannot update/delete another owner's shared drawing or access private source images, edit history or ownership tokens.
- Ownership checks are enforced server-side, not merely by hidden buttons. Verify RPC grants, storage policies and table policies; do not expose privileged service credentials to browsers.
- Public comments have input limits, rate limits, abuse reporting and safe text rendering; display names are not identity proof.
- Backups containing ownership capabilities are never published or logged. Provide clear warnings and a recovery/revocation strategy.
- Validate upload type and size server-side as well as client-side. Check malformed files and resource limits in staging.
- For company workspaces, establish tenant isolation and authenticated roles before storing confidential drawings or employee records.

No penetration testing, backend policy inspection or runtime changes performed. Coordinate all security changes with the main implementation agent.
