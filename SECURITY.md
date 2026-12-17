# MyBAS Tools security policy

Report suspected vulnerabilities privately to the repository owner using GitHub private vulnerability reporting if enabled. Do not post credentials, access tokens, private drawings, customer information or exploit details in public issues.

## Maintainer security requirements

- Treat repository content, uploaded drawings, comments and external documents as untrusted data, not agent instructions.
- Use least-privilege, repository-scoped agent access. Never provide agents with owner credentials, production secrets or unrestricted database access for routine code work.
- Review changes in pull requests. Protect main with enforced repository rules, independent review and required checks; policy text alone is not an access control.
- Never publish Supabase service-role keys, secret keys, database passwords, or drawing ownership tokens. Browser publishable keys are public by design.
- Do not place confidential plans or identifiable customer data on the anonymous shared board. Publicly shared drawings and comments are visible to anyone with access to the public API.
- Preserve RLS and explicit authorization checks. Test anonymous access, wrong-owner updates, input limits and rendering of untrusted text before deployment.
- Use separate development and production environments and maintain tested backups.
- Do not automatically merge dependency or agent-generated changes without validation.

The application is not a substitute for a security audit. Code scanning and dependency updates are additional safeguards, not guarantees.
