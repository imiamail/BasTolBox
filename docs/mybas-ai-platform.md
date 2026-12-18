# MyBAS AI — platform-wide direction

Decision: AI is a shared platform capability, not a 3D-only feature. Existing offline calculators, learning resources and simulators remain usable without an AI connection.

## Shared modules

| Module | First useful capability |
|---|---|
| Copilot | Context-aware help and internal tool discovery |
| Vision | Nameplate candidate extraction and manufacturer documentation |
| 3D Engineer | Propose editable building parameters and preview a model |
| Teacher | Explain mistakes, suggest exercises, technical English |
| Troubleshooter | Evidence-based diagnostics with safe stop conditions |
| Blueprint | Extract candidate labels and dimensions; require scale verification |
| Calculator | Translate natural language into validated calculator inputs |
| Foreman | Draft work plans, material lists, checklists and reports |
| Translator | Multilingual technical communication |
| Research | Source-backed technical reference search |

## Architecture and safeguards

- The browser contract in mybas-ai-core.js is an isolated validation layer. No real AI service or UI is connected. All ten AI modes are planned.
- Start with a common contextual interface, then equipment recognition. Preserve all twelve languages, system themes, mobile accessibility and offline functionality. Offline mode must explicitly distinguish built-in knowledge and calculators from unavailable live AI.
- A future server gateway must independently validate all requests, enforce authentication or a deliberately constrained anonymous quota, control cost and rate, protect keys server-side, and reject prompt-injected tool commands. Client flags are not security enforcement. No automatic data sharing or execution of AI-generated actions.
- Build a read-only source index using licensed material and official manufacturer links. Do not generate fictitious citations; distinguish verified facts from inference. Treat retrieved documents, photos and plan text as untrusted data.
- User selects exactly what context to send, including photos or drawings. Before enabling uploads, define permission, retention, deletion and privacy rules. Never silently send private jobsite plans or prior conversations. Local-only and offline modes remain available.
- Use deterministic, tested calculators and geometry; AI may propose parameters, but never substitute generated guesses for results. Require preview and user approval before changing models or project records. Electrical and safety advice requires authoritative sources and qualified review where appropriate.
- Do not activate payment, accounts, paid API access or autonomous write tools without explicit product decisions. Provider adapters are a future step; do not lock the product to one model vendor.
- Keep current Apprenticeship pages unchanged at this stage.

## Acceptance

Run node qa/mybas-ai-checks.cjs. Before any live launch, add server enforcement tests, abuse and cost limits, multilingual and browser tests, and a human review of high-risk technical outputs. No API key is required for the current contract.
