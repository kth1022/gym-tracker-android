# Knurl Accounts: Decision Sheet (Issue #42)

Fill this in to approve the accounts and cloud-recovery project. Each row has a
recommended default. Tick **Accept** to take it, or write your own answer under **Change**.
Rows marked **Needs you** cannot be decided without your accounts, domain, or hardware.

"Doc" means the default comes from `knurl-accounts-architecture.md`. "Proposed" means the
architecture doc leaves the value open and this sheet suggests one.

Nothing is built or deployed until the sign-off at the bottom is complete.

## A. Blocks everything else

| # | Decision | Recommended default | Source | Accept | Change |
|---|----------|---------------------|--------|--------|--------|
| 1 | Login method | Email magic links, no passwords. Passkeys later. Local-only use never requires an email. | Doc | [ ] | |
| 2 | API runtime and deployment | TypeScript on Node in a container, deployed as a TrueNAS custom app, next to PostgreSQL. The repo already has a TypeScript API under `cloudflare/`. | Proposed | [ ] | |
| 3 | Database and snapshot storage | PostgreSQL for accounts, devices, sessions, consents and snapshot metadata. Encrypted snapshot files in a dedicated dataset, not database rows. | Doc | [ ] | |
| 4 | Public access | Cloudflare Tunnel to one dedicated hostname. No TrueNAS port opened. Tailscale stays admin-only. | Doc | [ ] | |
| 5 | Hostname and domain | **Needs you.** Which domain, and what hostname, for example `api.<your-domain>`? | | | |
| 6 | Email provider and sender | **Needs you.** A transactional provider (not a self-hosted mail server) and a sender address on your domain, such as `no-reply@<your-domain>`. | Doc (provider type) | | |

## B. Privacy and security

| # | Decision | Recommended default | Source | Accept | Change |
|---|----------|---------------------|--------|--------|--------|
| 7 | Encryption | Server-managed envelope encryption: one key per account, wrapped by a service key kept in Vaultwarden, never in Git. The operator could technically decrypt snapshots. Client-side encryption is a later upgrade. | Doc | [ ] | |
| 8 | Who can read production data | Only you. No one else gets database or storage access. | Proposed | [ ] | |
| 9 | Server unavailable | The app keeps working fully offline. Cloud recovery is optional and never blocks logging. | Proposed | [ ] | |
| 10 | Account deletion | Deleting an account deletes its snapshots, devices, sessions and consents immediately, with a confirmation step. | Proposed | [ ] | |

## C. Snapshots and restore

| # | Decision | Recommended default | Source | Accept | Change |
|---|----------|---------------------|--------|--------|--------|
| 11 | Upload mode | Manual "Back up now", plus an optional automatic weekly backup that is off by default. | Proposed | [ ] | |
| 12 | Retention | Latest snapshot plus 4 older ones. Older ones are removed automatically. | Proposed | [ ] | |
| 13 | Maximum snapshot size | 10 MB per snapshot. Check real snapshot sizes before locking this in. | Proposed | [ ] | |
| 14 | Restore behavior | Replace local data only, no merge. Show the snapshot date and size, require confirmation, and take a local safety snapshot first. | Doc | [ ] | |
| 15 | Multi-device conflicts | No live sync. Restore always replaces. The newest snapshot is offered first. | Doc | [ ] | |

## D. Notifications

| # | Decision | Recommended default | Source | Accept | Change |
|---|----------|---------------------|--------|--------|--------|
| 16 | Release emails | Opt-in. Only major and migration-required releases, not every update. | Proposed | [ ] | |
| 17 | GitHub issue closure emails | Opt-in per feedback submission. At most one email per linked issue. | Doc | [ ] | |
| 18 | Unsubscribe and bounces | Every email has an unsubscribe link. Invalid addresses are recorded and not retried. | Doc | [ ] | |

## E. Analytics

| # | Decision | Recommended default | Source | Accept | Change |
|---|----------|---------------------|--------|--------|--------|
| 19 | Include analytics in the first release | No. Ship accounts and recovery first, add analytics after. | Proposed | [ ] | |
| 20 | Event allowlist, if included | App opened and version, update check/download/install result, plan import result, snapshot upload/restore result, feedback submission result. Outcome categories only. | Doc | [ ] | |
| 21 | Never collected | Names, emails, workout history, exercise names, weights, reps, group members, raw recovery data. | Doc | [ ] | |
| 22 | Opt-in wording and retention | Separate from the recovery consent. Can be turned off later, which deletes the anonymous ID. Suggested retention: 12 months. | Doc and Proposed | [ ] | |

## F. Before inviting users

| # | Decision | Recommended default | Source | Accept | Change |
|---|----------|---------------------|--------|--------|--------|
| 23 | Backups | Nightly off-device backup of PostgreSQL and the snapshot dataset. | Doc | [ ] | |
| 24 | Restore test | Restore a backup to a clean machine and recover a real snapshot before any user is invited. | Doc | [ ] | |
| 25 | Monitoring | Health check and an alert to your phone when the API or backup fails. | Proposed | [ ] | |
| 26 | Rollout | Family and testers only first, through tester builds. The release cycle still applies to every Android change. | Proposed | [ ] | |

## What I need from you to start

Only items 5 and 6 need information I don't have:

- The domain and hostname for the API.
- Your choice of email provider and the sender address.

Everything else can be accepted as written.

## Sign-off

- [ ] Decisions 1 to 26 are accepted or changed as marked above.
- [ ] I approve starting implementation at step 1 of the architecture doc: a private local
      API and database with health checks, nothing public yet.

Approved by: ____________________  Date: ____________
