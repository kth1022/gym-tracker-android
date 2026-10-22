# Knurl Feature Backlog

Use this file to collect feature ideas between releases. Add ideas here as they come up, then batch several related items into the next app update instead of publishing a new APK for every single feature.

## Release Batching Rule

- Add new ideas to `Candidate Features`.
- Create or link a GitHub Issue for every backlog item so users can see known bugs and requested features.
- Categorize GitHub Issues correctly: use `bug` for defects and `feature request` plus `enhancement` for feature ideas.
- Move items to `Planned For Next Update` when they are clearly useful, scoped, and worth shipping together.
- Start implementation when the planned list has several worthwhile items or one urgent fix.
- Every change ships as change -> tester build -> user verifies on the phone -> publish.
  Never publish a change the user has not confirmed on their own device. See the
  Release Cycle section of `docs/release-checklist.md`.
- Every tester build and public release must follow `docs/release-checklist.md`.
- Every shipped update still needs an increased `versionCode`, rebuilt APK, updated `latest.json`, a GitHub Release asset, updated in-app Help when workflows change, and updated wiki source in `docs/wiki/`.

## GitHub Backlog Sync

Last verified against `kth1022/gym-tracker-android` on 2026-10-21. GitHub has 28 open
issues, and all 28 are represented in this file.

- **Awaiting tester verification:** #37, #50, #51, #52, and #53. These remain unchecked
  because the latest separate tester app still requires phone testing and approval.
- **Deferred:** #3, #9, and #42-#49. These are intentionally not part of the current build.
- **Shipped locally but still open on GitHub:** #15, #17, #18, #21, #32-#36, and #38-#41.
  The local shipped status is intentional; the GitHub issues remain open for discussion and
  release-housekeeping. They should not be treated as missing backlog items.
- **Grouped duplicates:** #17/#38 are the exercise-note request, and #35/#36 are the theme
  color-wheel request. #37 is listed only in the tester section below.

Do not close a GitHub issue automatically during a documentation sync. Close or relabel one
only after the corresponding release or tester verification is explicitly confirmed.

## Completed In v1.9.2

- [x] Today shortcut on the Log date picker
  - GitHub Issue: #33
  - Category: feature
  - Source: in-app user feedback
  - Notes: Add a Today button near the Log page date controls that jumps directly back to the current calendar date.
  - Priority: low
  - Shipped: v1.9.2

- [x] Display zero-weight sets as bodyweight
  - GitHub Issue: #39
  - Category: feature
  - Source: in-app user feedback
  - Notes: When a user enters 0 lb for an exercise, display the logged set as BW or Bodyweight instead of 0 lb in set summaries and last-time values.
  - Priority: low
  - Shipped: v1.9.2

- [x] Split set-management controls
  - GitHub Issue: #15
  - Category: feature
  - Source: user feedback
  - Notes: Restore separate, quick controls for clearing a set and deleting a set instead of requiring a menu for both actions.
  - Priority: medium
  - Shipped: v1.9.2

- [x] Theme color wheels
  - GitHub Issues: #35, #36
  - Category: feature
  - Source: in-app user feedback
  - Notes: Replace manual theme color hex-code entry with native color pickers. Issues #35 and #36 are duplicate reports for the same request.
  - Priority: low
  - Shipped: v1.9.2; #35 and #36 are duplicate reports

- [x] Restore a complete recovery snapshot in the app
  - GitHub Issue: #40
  - Category: feature
  - Source: migration testing
  - Notes: Restore a private `GymTrackerRecoveryV1` JSON snapshot from Plan > Import and recover the plan, workout logs, group data, rest-day data, stretch data, and preferences together.
  - Priority: high
  - Shipped: v1.9.2

- [x] Import workout data using the workbook's full date range
  - GitHub Issue: #41
  - Category: bug
  - Source: migration testing
  - Notes: Detect the first and last dates in an imported workout-data workbook by default, including ISO and Excel serial date values, instead of defaulting to only the currently selected app date.
  - Priority: high
  - Shipped: v1.9.2

v1.9.1 shipped on 2026-08-31; see `Previously Completed`.

v1.9 is superseded and must not be treated as a shipped release: it was signed with a
regenerated key, could not install over v1.8, and reached no one. v1.9.1 carries all of
its fixes.

Baseline version for the next build is in `gradle.properties`. Raise `knurlVersionCode`
for every build that leaves this machine, tester builds included - the build now fails
if it is not above the published release. See `docs/release-checklist.md`.

## Completed In v1.10

- [x] Show received friend reaction counts on the You screen
  - GitHub Issue: #21
  - Category: feature
  - Source: user testing
  - Notes: On the You screen, show how many of each reaction type (for example, thumbs-up and fire) the user has received from online friends. Keep the Friends inbox for sender and workout-date detail.
  - Priority: medium
  - Shipped: v1.10

- [x] Rest timer manual controls and 30-second flash markers
  - GitHub Issue: #32
  - Category: feature
  - Source: in-app user feedback
  - Notes: Replace preset rest durations with one open-ended Start Rest control. Add pause, resume, and reset controls plus a visible flash or pulse at each 30-second mark so the user can track rest intervals without leaving the workout screen.
  - Priority: medium
  - Shipped: v1.10

- [x] Manual pause and resume for the daily workout elapsed timer
  - GitHub Issue: #34
  - Category: feature
  - Source: in-app user feedback
  - Notes: Keep the automatic workout elapsed timer behavior, but add manual pause, resume, and reset controls so the user can correct timing during interruptions or unusual workout flow without deleting logged data. Only exercise logging advances the clock; warm-up completion may start an untouched workout, while weight, sleep, notes, and later warm-up changes do not alter it.
  - Priority: medium
  - Shipped: v1.10

- [x] Exercise-specific notes
  - GitHub Issues: #17, #38
  - Category: feature
  - Source: user clarification
  - Notes: Allow a short note on an individual exercise, separate from the existing workout-level notes. It is visible when that exercise is next performed. Issue #38 is a later duplicate/clarification of #17.
  - Priority: medium
  - Shipped: v1.10; #38 remains a duplicate/clarification of #17

- [x] Edit exercise name and description, then update the plan
  - GitHub Issue: #18
  - Category: feature
  - Source: user feedback
  - Notes: Let a user rename an exercise and edit its description from the log, then optionally apply that change to the matching weekday going forward. The current swap and target-edit tools do not support arbitrary names or descriptions.
  - Priority: medium
  - Shipped: v1.10

## In Tester Build 1.11

- [ ] Circuit training mode
  - GitHub Issue: #37
  - Category: feature
  - Source: user feedback
  - Notes: A circuit day can contain multiple named circuits such as warm-up, strength, and cooldown. Each circuit stores its exercise list, rounds, exercise time, rest between exercises, and rest between rounds. The tester build adds circuit creation/conversion, reusable circuit templates, `GymTrackerCircuitPlanV1.xlsx` import/export, a landscape full-screen timer with round progress, automatic transitions, sound/vibration alerts, day-wide elapsed timing, and pause-after-five-minutes-away behavior. Circuit workouts do not log weights or reps and remain separate from standard and group workouts.
  - Priority: high
  - Status: tester build; user verification required before publishing
  - Tester revision 1.11-test5 includes native file-picker import routing, a three-second countdown, one long go alarm, the two-row timed-exercise layout, four evenly spaced timed-row action icons, and explicit circuit-wizard Next handling.

- [ ] Repair tester imports for plans and recovery snapshots
  - GitHub Issue: #50
  - Category: bug
  - Source: tester feedback
  - Notes: Accept Excel date cells in imported plan workbooks, preserve compatibility with earlier recovery snapshot field names, accept Android file-provider MIME variants, and show the underlying import error when a file is rejected.
  - Priority: high
  - Status: fixed in tester revision 1.11-test5; user verification required

- [ ] Add circuit transition countdown alarm
  - GitHub Issue: #51
  - Category: feature
  - Source: tester feedback
  - Notes: Play short cues at three, two, and one seconds before work/rest/round transitions, followed by one louder longer go alarm at the transition. Apply the same behavior for workout-to-rest and rest-to-work transitions, with mute support.
  - Priority: medium
  - Status: fixed in tester revision 1.11-test5; user verification required

- [ ] Improve timed-exercise set layout on phones
  - GitHub Issue: #52
  - Category: bug
  - Source: tester feedback
  - Notes: Replace the four cramped text controls with compact icon buttons using standard symbols: play for Start, check/edit for Log, erase for clearing data, and x for Delete. Keep the weight and time fields visible on narrow screens.
  - Priority: high
  - Status: fixed in tester revision 1.11-test5; user verification required

- [ ] Circuit wizard Next must open the next circuit
  - GitHub Issue: #53
  - Category: bug
  - Source: tester feedback
  - Notes: Next saves the current circuit and opens the next circuit editor. Complete Plan is the only action that finalizes the day plan; the final circuit does not show a misleading Next action.
  - Priority: high
  - Status: fixed in tester revision 1.11-test5; user verification required

## Deferred Project: Accounts And Cloud Recovery

This project is intentionally deferred. The architecture decision record is
[`docs/knurl-accounts-architecture.md`](docs/knurl-accounts-architecture.md), with the
operator checklist in
[`docs/knurl-accounts-cloud-recovery-guide.md`](docs/knurl-accounts-cloud-recovery-guide.md).
These items are not part of the current app update. Resolve the listed decisions before
implementation.

- [ ] Knurl account creation and login
  - GitHub Issue: #43
  - Category: feature
  - Notes: Decide between password login, magic links, and passkeys; define email verification, session expiry, account deletion, and local-profile linking.
  - Priority: high

- [ ] Opt-in encrypted recovery snapshot backup and restore
  - GitHub Issue: #44
  - Category: feature
  - Notes: Define client/server encryption, snapshot versioning, retention, storage limits, restore confirmation, conflict handling, and the fresh-install login flow.
  - Priority: high

- [ ] Reinstall migration and device management
  - GitHub Issue: #45
  - Category: feature
  - Notes: Define how users link an existing local install, view active devices, revoke a lost device, recover after a signing-key reset, and prevent an unintended overwrite.
  - Priority: high

- [ ] Major-release and migration email notifications
  - GitHub Issue: #46
  - Category: feature
  - Notes: Define release severity, opt-in consent, unsubscribe behavior, delivery provider, migration/security notices, and delivery failure handling.
  - Priority: medium

- [ ] Notify users when their GitHub feedback issue is closed
  - GitHub Issue: #47
  - Category: feature
  - Notes: Associate an opted-in email with a GitHub issue, verify GitHub webhooks, send one closure notification, and define privacy retention and duplicate handling.
  - Priority: medium

- [ ] Opt-in privacy-preserving analytics
  - GitHub Issue: #48
  - Category: feature
  - Notes: Define an anonymous event allowlist, consent screen, retention, export/delete behavior, dashboard, and a strict prohibition on collecting workout history or weights.
  - Priority: medium

- [ ] Self-host Knurl account services on HomeOps and TrueNAS
  - GitHub Issue: #49
  - Category: feature
  - Notes: Define the API runtime, PostgreSQL, encrypted snapshot storage, Cloudflare Tunnel/public endpoint, backups, monitoring, Vaultwarden secrets, and disaster recovery.
  - Priority: high

- [ ] Resolve the account/cloud-recovery architecture as one release project
  - GitHub Issue: #42
  - Category: feature
  - Notes: Planning umbrella for issues #43-#49. Decide which data is stored, who can decrypt it, how users consent, what happens when the server is unavailable, and whether HomeOps remains the system of record.
  - Priority: high

### Decisions Required Before Implementation

- Authentication: password, magic link, passkey, or a combination.
- Encryption: server-managed encryption for convenience versus client-side encryption for stronger privacy.
- Storage: PostgreSQL metadata plus encrypted object storage on TrueNAS, with an off-device backup.
- Public access: Cloudflare Tunnel and a dedicated Knurl API hostname; Tailscale remains for administration only.
- Email: transactional email provider, sender address, unsubscribe handling, and bounce handling.
- Snapshot policy: upload frequency, manual versus automatic snapshots, retention count, size limits, and delete-account behavior.
- Restore behavior: preview and explicit confirmation, replacement versus merge, and conflict handling across devices.
- Analytics: exact anonymous events, opt-in wording, retention, and whether analytics can be disabled later.
- Operations: monitoring, alerting, disaster recovery testing, and who can access production data.

## Candidate Features

Add new ideas below using this format:

```markdown
- [ ] Feature name
  - GitHub Issue: #123
  - Category: feature / bug
  - Source: user / trainer / testing / bug report
  - Notes: brief description, workflow, or expected behavior
  - Priority: low / medium / high
```

- [ ] Google Drive and Google Sheets export/import
  - GitHub Issue: #3
  - Category: feature
  - Source: user suggestion
  - Notes: Allow users to export plans, workout logs, group member data, and recovery data to Google Drive in a Google Sheets-accessible format without leaving the app. Also evaluate importing plans or data directly from Google Sheets inside the app with validation, preview, duplicate detection, and conflict handling.
  - Priority: medium

## Later Ideas

Use this section for useful ideas that are not ready for the next release.

- [ ] Superset set entry with two weights and two reps
  - GitHub Issue: #9 (absorbed #24, closed as duplicate)
  - Category: feature
  - Source: user feedback
  - Notes: Requirements need clarification from the user before implementation. Confirm the expected superset workflow and data model, including how paired movements, weights, reps, volume, Use Last, Progress/Trend, and export/import should behave.
  - Priority: later

## Previously Completed

Move shipped items here with the release version.

- [x] Restore the correct app signing key and prevent silent key drift
  - GitHub Issue: #27
  - Shipped: v1.9.1
  - Category: bug
  - Source: user testing ("App not installed")
  - Notes: the default debug keystore expired and was regenerated on 2026-08-25, changing
    the signing identity from `030f60f9...` to `dd84967b...`. Android cannot install an
    update signed with a different key, so v1.9 was uninstallable and users silently stayed
    on v1.8 - which is why the v1.9 fixes appeared not to work. The original keystore was
    recovered, `app/build.gradle` now pins it, and the build fails on fingerprint mismatch.
  - Priority: high
  - Test workflow: install over an existing v1.8 install and confirm it updates without
    uninstalling and that logged history survives. Confirm the build fails when pointed at a
    different keystore.

- [x] Tap a logged set to reopen it
  - GitHub Issue: #29
  - Shipped: v1.9.1
  - Category: bug
  - Source: user testing
  - Notes: the logged-set row was styled as clickable but only the small Edit pill carried
    the action. The whole row is now a button that reopens the set as a draft with its
    values intact and the Log set button restored.
  - Priority: high
  - Test workflow: log a set, tap anywhere on the row, confirm it reopens with the value
    preserved and can be logged again.

- [x] Sets must not auto-log on timed exercises or in group workouts
  - GitHub Issue: #28
  - Shipped: v1.9.1
  - Category: bug
  - Source: user testing
  - Notes: #23's draft logic only applied to rows carrying `kbigwrap`, the big single-set
    card. Timed exercises and group member rows render through `renderSetRow`, which had
    neither that class nor a Log button, so the first keystroke logged the set and flipped
    the workout to Complete. Typing and the steppers now always leave a draft, and those
    rows gained a Log button that becomes a check to reopen. Group `Use last` fills drafts
    instead of completing the workout.
  - Priority: high
  - Test workflow: type into a plank set and a group member's set and confirm the day stays
    Scheduled. Press Log on each and confirm it completes. Press the check and confirm it
    reopens. Confirm stopping a timer with Record still logs.

- [x] Last time must show every set, not just the top set
  - GitHub Issue: #30
  - Shipped: v1.9.1
  - Category: bug
  - Source: user testing
  - Notes: the card showed only the final set of the previous session. It now lists every
    logged set with the date, for example `Last Aug 24: 135x10, 145x8, 145x7`. Bodyweight
    sets render as `BW`.
  - Priority: high
  - Test workflow: log three sets including one bodyweight set, then open the same exercise
    on a later day and confirm all three appear with the correct date.

- [x] Workout elapsed time must stop
  - GitHub Issue: #31
  - Shipped: v1.9.1
  - Category: bug
  - Source: user testing
  - Notes: `formatElapsed` measured `Date.now() - startedAt` with no end, so once a workout
    started the clock ran forever and an old day showed the time since it happened rather
    than how long it took. The session now records `lastLogAt` and `finishedAt`. The clock
    starts on the first logged set or on marking the warm-up done, stops when every set is
    logged, resumes if a set is reopened, freezes three hours after the last logged thing
    for an abandoned workout, and shows a past day's real duration. Sessions logged before
    this existed have no knowable end and read as `--:--` instead of a fabricated number.
    Durations past an hour now render as `1:34:07` rather than `94:07`.
  - Priority: high
  - Test workflow: log a set and confirm the clock starts near zero. Log the last set and
    confirm it freezes. Reopen a set and confirm it runs again. Open a workout from a
    previous week and confirm it shows that workout's duration, not days.

- [x] Restore Use Last in group workout logging
  - GitHub Issue: #14
  - Shipped: v1.9
  - Category: bug
  - Priority: high
  - Change: the group member card renders a `Use last` button again, and the `uselast`
    handler resolves the correct person and profile via `data-person` instead of always
    writing to the current client's session.
  - Test workflow: run a group workout with two members who each have prior data for the
    same exercise. Confirm both members show `Use last`, that tapping it fills only that
    member's sets, that the copied values come from that member's own history, and that
    the standard single-user workout still shows and honours `Use last`.

- [x] Reset online reaction buttons after send
  - GitHub Issue: #20
  - Shipped: v1.9
  - Category: bug
  - Priority: high
  - Change: a successful `sendSocialReaction` clears the stored selection for that friend
    and workout, so the button returns to its unselected state. A failed send still keeps
    the reaction locally so nothing is lost offline.
  - Test workflow: send a thumbs-up to an online friend and confirm the button clears and
    another reaction can be sent. Then turn off networking, send a reaction, and confirm it
    stays selected with the "saved locally" message.

- [x] Show planned sets and reps in the standard workout log
  - GitHub Issue: #22
  - Shipped: v1.9
  - Category: bug
  - Priority: high
  - Change: standard exercise cards show a `Target: 3 sets × 10-12` chip alongside the
    existing `Set n of m` chip, matching what group cards already displayed. The chip is
    omitted when the plan specifies no prescription.
  - Test workflow: open a plan day with a full prescription and confirm the target chip
    matches the plan. Confirm an exercise with only sets, only reps, or neither renders
    sensibly rather than showing an empty target.

- [x] Keep set entry as a draft until Log Set is pressed, and allow edits afterward
  - GitHub Issue: #23
  - Shipped: v1.9
  - Category: bug
  - Priority: high
  - Change: sets carry a `logged` flag. Typing a weight or reps, or using the +/- steppers,
    marks the set a draft and no longer flips the workout to Complete. `Log set` commits it;
    a new `Edit` action on a logged row reopens it as a draft. Status, volume, set counts,
    exports and "last time" lookups all count only committed sets. Sets saved before this
    flag existed are still treated as logged.
  - Test workflow: type a weight on a scheduled workout and confirm the day stays
    Scheduled and the calendar does not mark it complete. Press `Log set` and confirm it
    becomes Complete. Press `Edit` on a logged set, confirm it reopens for editing, and
    re-log it. Confirm a bodyweight exercise logs with reps and no weight. Confirm a
    workout logged in a previous version still reads as Complete after upgrading.

- [x] Plan import must not be retroactive
  - GitHub Issue: #25
  - Shipped: v1.9
  - Category: bug
  - Priority: high
  - Change: plan import now clips the incoming plan to an effective start date before
    merging. The plan starts on the upload date, or on the next day the incoming plan
    schedules a workout when the upload date already has logged data. Past dates keep
    their existing template, `dateMin` is no longer pulled backwards by an import, and
    the toast reports the start date and how many past days were left alone. Importing a
    plan that is entirely in the past is refused with a clear message.
  - Test workflow: import a plan whose workbook starts weeks in the past on a day with no
    logged workout, and confirm it starts today with past days untouched. Log a workout
    today, import again, and confirm it starts on the next scheduled day and today's log
    survives. Import a plan that is entirely in the past and confirm nothing is imported.
    Confirm the v1.7 behaviour for #5 still holds on previously logged days.

- [x] Ship only generic plan content in the APK
  - GitHub Issue: #26
  - Shipped: v1.9
  - Category: bug
  - Priority: high
  - Change: the built-in legacy v24 plan shipped one real person's working weights in
    `kw`/`kr`/`bw`/`br` on 32 exercises; those fields are stripped and the generic
    exercise, sets, reps and coaching notes remain. Legacy detection no longer matches
    hardcoded names - it keys off the legacy storage keys and recovers client names from
    the user's own data. `app/build.gradle` now fails the build if the shipped asset
    contains a non-empty `clients` roster, a denylisted personal name, or numeric
    `kw/kr/bw/br` values.
  - Test workflow: confirm a clean build passes and that dirtying the asset with a
    personal name, a client roster, or a numeric working weight fails the build with a
    clear message. Install on a device with no prior data and confirm onboarding shows
    only "Main Plan" with no clients. Confirm legacy recovery still works from legacy
    storage keys.

- [x] Rest timer between sets
  - Shipped: v1.4
  - Notes: Added quick in-app rest timers and timed-exercise timer support.

- [x] Rest-day body weight and sleep tracking
  - Shipped: v1.4
  - Notes: Added rest-day body weight, sleep, and notes entry.

- [x] Show previous set values during group workouts
  - Shipped: v1.4
  - Notes: Group workout logging now shows each member's previous values for the exercise.

- [x] Time-based rep input for timed exercises
  - Shipped: v1.4
  - Notes: Timed targets use a seconds-style input and can record elapsed timer time.

- [x] In-app feedback and feature request link
  - Shipped: v1.6
  - Notes: Feedback, bug reports, data recovery requests, and general feedback are completed inside the app and submitted to GitHub Issues through a secure HomeOps relay without embedding a GitHub token in the APK.

- [x] Data recovery report diagnostics
  - Shipped: v1.6
  - Notes: Data Recovery issues include useful diagnostic context and storage inventory metadata. Full workout history is not posted automatically to public GitHub Issues.

- [x] Reschedule a planned workout to another day
  - Shipped: v1.6
  - Notes: Users can clear the selected date to a rest day while preserving the replaced workout template for later use. Users can load an existing planned weekday workout onto the selected date.

- [x] Export blank workout plan template for import
  - Shipped: v1.6
  - Notes: Users can export a blank `GymTrackerPlanV1` workbook template with the same sheet names and headers accepted by the plan importer.

- [x] Automatic update availability notification
  - GitHub Issue: #4
  - Shipped: v1.7
  - Notes: The app checks for updates automatically at startup and periodically while open, shows an in-app update banner when a newer GitHub-hosted version is available, and keeps the manual User tab check.

- [x] Preserve completed week data when importing a new plan
  - GitHub Issue: #5
  - Shipped: v1.7
  - Notes: Plan imports preserve dates that already have logged workout data so completed days remain connected to their original workout template.

- [x] Provide a sample Excel workout plan file
  - GitHub Issue: #6
  - Shipped: v1.7
  - Notes: The Plan tab exports a filled sample `GymTrackerPlanV1` workbook showing valid plan sheets, headers, dates, exercises, timed targets, and stretching rows.

- [x] Online friend streak sharing and encouragement reactions
  - GitHub Issue: #19
  - Shipped: v1.8
  - Notes: Friends can opt in to online sync, share lightweight workout streak summaries, add online friends by cloud code or QR code, and send thumbs-up or fire encouragement reactions through the Cloudflare Worker and D1 social API.
