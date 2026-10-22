# Import, Export, And Templates

Gym Tracker uses workbook and JSON exports for plans, logs, recovery snapshots, and troubleshooting.

## Workout Plan Workbooks

Workout plan imports must use the Gym Tracker plan workbook structure. The safest starting point is the blank workout plan template exported by the app.

The Plan tab can export:

- A blank workout plan template for building a plan from scratch.
- A sample workout plan workbook that shows valid sessions, exercises, timed exercise targets, notes, and optional stretch rows.

When a new plan is imported, Gym Tracker preserves dates that already have logged workout data. This keeps completed workouts connected to the plan template they were originally performed against.

## Recovery Snapshot

A recovery snapshot is a private JSON export that restores the plan, workout logs, group data, rest-day entries, stretch data, and preferences after an update, phone change, or import problem.

Use a recovery snapshot when:

- A user's plan disappears after updating.
- Group workout member data is missing.
- Older app data needs to be inspected.
- The maintainer asks for full recovery data privately.

To restore one, open **Plan > Import > Restore Recovery Snapshot**, choose the JSON file,
and confirm the replacement warning. The snapshot is the preferred migration file because
it restores all supported app data together. Keep it private because it contains workout
history and local preferences.

Workout-data workbook imports detect the first and last dates in the workbook and select
that full range by default. The range can still be narrowed before importing.

## Data Recovery Issue

A Data Recovery issue is different from a full recovery snapshot. It sends useful diagnostics and storage inventory metadata to GitHub Issues through the feedback relay. It does not automatically post full workout history.

## Future Google Drive And Sheets Support

Google Drive and Google Sheets import/export remains a backlog item. The intended workflow is fully in-app, without requiring users to leave Gym Tracker.

The planning and setup checklist is in
[`docs/google-drive-sheets-setup-guide.md`](../google-drive-sheets-setup-guide.md).

## Circuit plans

Circuit workouts use a separate `GymTrackerCircuitPlanV1.xlsx` workbook. The workbook contains `PlanMeta`, `CircuitPlan`, `Circuits`, `CircuitExercises`, `Exercises`, and `Instructions` sheets. `CircuitPlan` assigns named circuits to dates, `Circuits` stores rounds and timing in seconds, `CircuitExercises` stores exercise order, and `Exercises` populates the available exercise picker. Importing a circuit workbook also saves its circuits for reuse in Plan tools.

Circuit and shared plan imports accept ISO dates and normal Excel date cells. If Android's file picker does not filter a recovery JSON file correctly, choose the file through the general file picker; the app accepts JSON MIME variants and validates the snapshot before replacing local data.

Circuit timer alerts give a short cue at three seconds, two seconds, and one second before a work/rest/round transition, followed by one longer go alarm at the transition. The timer's mute control disables both sound and vibration.
