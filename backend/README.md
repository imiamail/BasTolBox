# Shared Markups deployment

GitHub Pages is static. This repository contains the complete browser UI and a separate Supabase SQL migration; no shared server is configured by default. The editor and personal drawings work offline. Never place database passwords, service-role keys, or ownership capabilities in the repository.

1. Create or select a dedicated Supabase project.
2. Apply `backend/shared-markups.sql` as the database owner (SQL editor/migration). Confirm that the private schema is not exposed in the API.
3. Set `field-share-config.js` to the project's HTTPS URL and **publishable** key (or legacy anon key). No service-role key. Deploy GitHub Pages.
4. Verify from two independent browser profiles: publish a test markup with notes, read it as a visitor, change it as owner, unpublish it and refresh both galleries. Run the ownership tests in a separate disposable database.
5. Before public rollout, configure abuse/rate limits and monitoring in the backend. Anonymous publishing can be abused; the initial board is deliberately capped at 100 public drawings and 1000 reserved IDs and 80 MB of total encoded snapshot data, with each image limited to 5.5 million encoded characters. Adjust quotas only after reviewing storage and billing. No production project has been provisioned by this commit.

Ownership is a per-drawing random 256-bit capability saved in IndexedDB. Only its SHA-256 hash is stored server-side. A public reader receives a flattened image and comment, not the editable source or the capability. No user login is required. Clearing browser data may permanently remove your ability to unpublish or edit a shared drawing; an administrator can remove public records manually. Exporting PNG does not back up ownership capabilities. Unpublishing removes the public image and note from the board but cannot recall screenshots/downloads or previously loaded copies. Public drawings must be authorized and non-confidential.

## Deployment status
The dedicated MyBAS Tools Supabase project in ca-central-1 is provisioned; the migration and rollback-only anonymous role ownership smoke test passed. The public client uses only a publishable key. Public board quotas apply; monitor anonymous usage and keep private backups. No private drawings are uploaded unless explicitly shared.
