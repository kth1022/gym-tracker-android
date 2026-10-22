# Knurl Google Drive And Google Sheets Setup Guide

Status: planning guide. This document covers backlog issue #3. The feature is not currently
implemented and this guide does not authorize an OAuth client or production release.

The intended user experience is fully in-app: the user signs in to Google from Knurl,
chooses an export/import action, and never has to leave Knurl to copy files manually.

## 1. Decide what Google is used for

Keep the two use cases separate:

- **User-visible documents:** plans, workout logs, circuit plans, and selected reports that
  the user can open in Google Drive or Google Sheets.
- **Hidden application backup:** optional app-specific metadata or recovery data, if it is
  ever needed. This is not suitable for user-visible spreadsheets.

The account/cloud recovery project is a separate service. Google Drive/Sheets should not be
required for normal offline use or for the HomeOps recovery server.

## 2. Choose the first implementation boundary

Recommended first release:

1. Export the existing validated workbook formats to a user-selected Google Drive location.
2. Export a new workbook or update a Knurl-created workbook, rather than editing arbitrary
   spreadsheets at first.
3. Import a selected Knurl workbook after downloading it through the in-app picker flow.
4. Preview validation results before replacing or adding plans.
5. Keep recovery snapshots as JSON/backup files, not as editable Sheets data.
6. Add direct Google Sheets cell-level import/export only after workbook import/export is
   stable.

This limits accidental changes to unrelated Drive files and gives users a readable backup.

## 3. Create or select the Google Cloud project

1. Use a dedicated Google Cloud project for Knurl integrations.
2. Record the project ID in the private maintainer notes.
3. Enable the Google Drive API and Google Sheets API.
4. Enable any picker API required by the selected in-app file-selection implementation.
5. Configure the OAuth consent screen with the Knurl app name, support email, developer
   contact, privacy policy, and authorized test users while the app is in testing.
6. Keep the app's production and tester package identifiers distinct.

Reference: [Google OAuth 2.0 overview](https://developers.google.com/identity/protocols/oauth2/).

## 4. Configure Android OAuth clients

Create or verify an Android OAuth client for each package that will use Google sign-in:

- Production package: `com.homeops.gymtracker`
- Circuit tester package: `com.homeops.gymtracker.tester`

For each client, use the package name and the SHA-1 certificate fingerprint for the build
that will be tested. A tester build signed with a different key needs its own client or a
matching client configuration.

The previously supplied Android client JSON is configuration input, not a file to commit.
Keep it outside Git, do not put it in the APK, and do not paste it into issues or chat. Only
the required client ID/configuration values should be used during implementation.

## 5. Use the narrowest practical OAuth scopes

Start with least-privilege scopes and confirm them during implementation:

- `https://www.googleapis.com/auth/drive.file` for files created or explicitly selected for
  use by Knurl.
- `https://www.googleapis.com/auth/spreadsheets` only when Knurl must create or update
  spreadsheet contents through the Sheets API.
- `https://www.googleapis.com/auth/drive.appdata` only for hidden app-specific files; it is
  not appropriate for a workbook the user must browse or share.

Avoid full Drive access unless a later requirement proves it necessary. Explain the requested
access in the consent screen and handle denied, expired, and revoked grants gracefully.

References:

- [Google OAuth scopes](https://developers.google.com/identity/protocols/oauth2/scopes)
- [Drive files and storage spaces](https://developers.google.com/workspace/drive/api/guides/about-files)
- [Drive appDataFolder](https://developers.google.com/workspace/drive/api/guides/appdata)

## 6. Define the workbook contract

Use the existing Knurl formats as the source of truth:

- Standard plan workbook: `GymTrackerPlanV1.xlsx`
- Circuit plan workbook: `GymTrackerCircuitPlanV1.xlsx`
- Circuit sheets: `PlanMeta`, `CircuitPlan`, `Circuits`, `CircuitExercises`, `Exercises`,
  and `Instructions`
- Recovery snapshots remain `GymTrackerRecoveryV1` JSON and are not converted to editable
  Sheets rows.

The workbook import pipeline must:

1. Detect the format/version before reading rows.
2. Validate required sheets, headers, dates, exercise names, time values, and duplicates.
3. Show a preview with warnings and errors before applying changes.
4. Preserve existing history and user-entered workout data unless the user explicitly chooses
   a replacement operation.
5. Report the source file, import time, and validation result in the app.

## 7. Define the in-app workflow

### Export

1. User taps Plan or Data Tools and chooses Google Drive export.
2. Knurl asks the user to authorize Google access if needed.
3. User chooses plan, workout data, group data, or a recovery-safe export.
4. Knurl generates the validated workbook locally.
5. Knurl creates or updates a Knurl-owned Drive file and shows the result in-app.
6. The app retains the Drive file ID only after successful creation and allows disconnecting
   the Google account.

### Import

1. User taps Import from Google Drive/Sheets.
2. Knurl shows only files the user selected or Knurl-created where possible.
3. Knurl downloads the workbook or reads the selected Sheet.
4. Knurl validates and previews changes.
5. User confirms merge or replacement according to the final conflict policy.
6. Knurl creates a local safety snapshot before applying the import.

## 8. Security and privacy requirements

- Use Google's Android OAuth libraries and platform browser flow; do not implement OAuth by
  hand.
- Store access/refresh tokens only in Android protected storage and clear them on disconnect.
- Never commit OAuth JSON, tokens, or exported workout data.
- Do not send Google tokens through the HomeOps API unless a later server-side design requires
  it and the architecture is updated.
- Explain that exported workbooks may contain weights, reps, dates, and group-member data.
- Provide disconnect/revoke guidance and a local deletion option for cached file IDs.
- Do not include raw workout data in analytics.

## 9. Testing and rollout

Test with a separate Google account and the tester package first:

- First authorization, denied authorization, revoked access, and expired token.
- Export a standard plan, circuit plan, workout log, and group data workbook.
- Open each export in Google Sheets and verify dates, times, names, and formatting.
- Import a valid workbook, a missing-sheet workbook, a duplicate workbook, and a malformed
  workbook.
- Confirm existing history is unchanged until the user confirms the operation.
- Test offline behavior and a partially completed upload.
- Confirm production and tester builds cannot accidentally share an incompatible OAuth client
  or overwrite the wrong Drive file.

Before release, update Help, the GitHub wiki, the backlog, and the linked GitHub issue. Build
and test an APK before publishing; do not publish until the user approves the test build.

## 10. Current status

Issue #3 is still a candidate/deferred feature. The repository has workbook formats and import
validation behavior, but it does not yet have Google OAuth, Drive export, or Google Sheets
import/export implemented.
