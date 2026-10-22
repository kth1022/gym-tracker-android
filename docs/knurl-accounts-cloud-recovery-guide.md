# Knurl Accounts And Cloud Recovery Setup Guide

Status: planning guide. This document does not deploy services, create accounts, or
authorize a production release. It is the operator checklist for backlog issues #42-#49.

Architecture reference: [knurl-accounts-architecture.md](knurl-accounts-architecture.md).

## 1. Confirm the product decisions

Before implementation, record these decisions in the architecture document and backlog:

- Use email magic links for the first account release.
- Keep local-only use available; account creation and cloud recovery are opt-in.
- Use replacement restore with an explicit confirmation and a local safety snapshot.
- Use HomeOps/TrueNAS as the system of record behind a Cloudflare Tunnel.
- Use PostgreSQL for metadata and encrypted file/object storage for snapshots.
- Use server-managed envelope encryption for the trusted-family MVP.
- Use a transactional email provider instead of self-hosting mail.
- Keep analytics separate from recovery consent and strictly opt-in.
- Set snapshot retention, maximum upload size, account deletion behavior, and recovery frequency.

Do not start coding until the decisions are approved. The architecture document is the
source of truth if this guide and an older note disagree.

## 2. Prepare the infrastructure

Required components:

1. A TrueNAS or HomeOps host that can run containers reliably.
2. PostgreSQL with persistent storage and scheduled backups.
3. Encrypted snapshot storage, preferably a dedicated dataset or S3-compatible object store.
4. A HomeOps API service with a health endpoint and database migrations.
5. A Cloudflare account and a named hostname for the API. The existing feedback/social
   Workers remain separate from the account API.
6. `cloudflared` running on the private network. Cloudflare Tunnel is outbound-only; do
   not expose a TrueNAS port directly to the Internet.
7. Vaultwarden or another protected secret store for deployment secrets.
8. A transactional email provider and sender domain for magic links and opt-in notices.
9. An off-device backup target and a documented restore test.

Reference: [Cloudflare Tunnel setup](https://developers.cloudflare.com/tunnel/get-started/).

## 3. Create and store secrets safely

Create these as deployment secrets, never as committed files or APK resources:

| Secret | Used by | Notes |
| --- | --- | --- |
| Database connection string | API | Least-privilege database user |
| Session/signing key | API | Rotate with a documented migration plan |
| Snapshot service encryption key | API | Required to decrypt account keys |
| Email provider credential | API worker/job | Restrict to sending only |
| GitHub webhook secret | API | Verify issue-closure callbacks |
| Cloudflare tunnel credential | `cloudflared` | Keep on the tunnel host only |
| Administrative credentials | Operations | Store in Vaultwarden; never in Git |

Back up the encryption key and tunnel recovery material separately from the database. A
database backup without the encryption key cannot restore snapshots; a leaked key must be
revoked and rotated.

## 4. Deploy the private API first

1. Create the API repository/service configuration and a private staging environment.
2. Run PostgreSQL migrations for accounts, devices, sessions, consents, snapshots,
   feedback links, and optional analytics events.
3. Bind the API to localhost or the private network before the tunnel is configured.
4. Add health checks that do not reveal database credentials, account data, or snapshot data.
5. Implement rate limiting for login requests and generic responses that do not reveal whether
   an email is registered.
6. Implement magic-link expiry, single use, token hashing at rest, refresh-token rotation,
   device revocation, and account deletion.
7. Add snapshot upload, list, delete, and restore authorization endpoints.
8. Encrypt each snapshot before writing it to storage. Store only metadata and ciphertext.
9. Add size limits, checksums, format versions, retention cleanup, and audit events.

Do not connect the production Android app until the private staging API passes the tests in
section 8.

## 5. Publish the API through Cloudflare

1. Create a dedicated Cloudflare Tunnel for the Knurl API.
2. Run `cloudflared` on the HomeOps/TrueNAS network and route the chosen API hostname to
   the private API port.
3. Use HTTPS at the public hostname and confirm the origin is not reachable directly.
4. Restrict administration endpoints separately from mobile API endpoints. Tailscale remains
   the preferred path for maintenance and private dashboards.
5. Add Cloudflare rate limiting or equivalent edge protection for login and upload routes.
6. Confirm the public health endpoint returns only a minimal service status.
7. Record the hostname and tunnel name in the private operations notes, not in secrets.

## 6. Implement the Android account and recovery flow

The app should continue to work offline and without an account.

1. Add an Account screen with sign-in, sign-out, device status, and account deletion.
2. Add separate consent controls for cloud recovery, release email, issue-closure email,
   and analytics.
3. On first sign-in, show the latest snapshot date, app/data format version, and size.
4. Require explicit restore confirmation. Before replacement, create a local safety snapshot.
5. Show upload, restore, unavailable-server, expired-link, and storage-limit states.
6. Allow the user to revoke the current or another device.
7. Never include workout details, weights, group-member data, or raw snapshots in analytics.
8. Keep the API base URL configurable by build type so a tester environment cannot overwrite
   production data.

## 7. Add email and GitHub notifications

1. Add release records with severity, migration requirement, and target audience.
2. Send only to users who separately opted into release email.
3. Link a feedback issue only when the user opted into issue follow-up.
4. Verify GitHub webhook signatures and make closure notifications idempotent.
5. Include unsubscribe and account-preferences links in every message.
6. Record delivery failures and stop retrying permanently invalid addresses.

## 8. Required acceptance tests

- Create a new account from a clean install.
- Sign in with an expired, reused, and valid magic link.
- Upload a snapshot, list it, download it, and restore it after clearing app data.
- Confirm restore replacement requires consent and creates a local safety snapshot.
- Confirm a second device can restore but cannot access another account.
- Revoke a device and confirm its refresh token stops working.
- Test offline use before, during, and after a failed upload.
- Restore PostgreSQL and encrypted snapshot storage from backup on a separate host.
- Rotate a non-primary secret and document the recovery procedure.
- Delete an account and verify metadata, snapshots, and notification records follow the policy.
- Confirm analytics are absent until opted in and stop after opt-out.
- Confirm a closed GitHub issue produces at most one notification.

## 9. Release checklist

Before a production release:

- Update in-app Help and the GitHub wiki.
- Update the backlog and linked GitHub issues.
- Test migration and restore against a copy of production-like data.
- Verify privacy/consent wording and unsubscribe behavior.
- Verify backups and the last restore test date.
- Build a separate tester APK first when account/recovery behavior changes.
- Do not publish until phone testing and user approval are complete.

## 10. Current status

The repository currently contains the architecture decision record, but no account API,
database, Cloudflare tunnel, email provider, or Android account/recovery implementation has
been deployed. Issues #42-#49 remain planning work.
