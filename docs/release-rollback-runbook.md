# Safe release and rollback

GitHub push runs for ce9668af9439e341b17dc1e88caaeaa7215c030a were observed in progress: Toolbox smoke checks and Security - CodeQL. No conclusions yet at inspection. Do not duplicate or modify existing workflows without reviewing their scope.

Before release: identify exact deployed commit and last verified good commit; check existing CI conclusions, static asset checks, browser smoke tests, all 12 language entry points, offline update, 3D launch and synthetic persistence. Record deployment provider and release identifier. A passing CI run alone does not establish a successful deployment.

Rollback: coordinate with active contributors, identify offending changes and database compatibility, prefer a reviewed revert commit or provider-supported redeploy of a verified artifact. Never force-push main or reset shared history. Do not revert unrelated concurrent work. Check service worker cache version and upgrade behavior; preserve localStorage and IndexedDB. Database rollback requires separate review and backup; never automatically reverse destructive migrations. Verify public site and critical workflows after rollback. Record incident and exact versions.

No workflow, branch protection, hosting, database or deployment configuration changed. Actual rollback and deployed version not verified.
