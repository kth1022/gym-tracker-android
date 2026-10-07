# Knurl Maintainer Handoff

## Current State

- Current public release: Knurl `1.9.2`, version code `32`.
- Release commit: `c61f982 Release Knurl 1.9.2`.
- Release tag: `v1.9.2`.
- Release was pushed to `main` and approved after phone verification.
- Public build: `1.9.2`, version code `32`.
- The source batch includes backlog issues #33, #39, #15, and #35/#36.
- In-app Help, wiki source, and `FEATURE_BACKLOG.md` were updated.
- The final public APK was built, uploaded, and verified from the public GitHub release.

## Signing-Key Recovery

**Correction, 2026-10-07: the original key was never lost.** It was in WSL the whole time: `~/.android/debug.keystore` and `~/.android/knurl-signing-key-backup.keystore` on Kevin-PC, certificate `03:0F:60:F9...`. It is also in Vaultwarden, HomeOps > "Knurl APK signing keystore". The search below covered only Windows paths and `D:\`. Kevin chose to go back to the original key: 1.10.1 is 1.10 re-signed with it, so 1.9.1 installs update normally. Phones that installed 1.9.2 or 1.10 (replacement key) move back once with the recovery-snapshot migration. The replacement key stays in Vaultwarden ("Knurl APK signing keystore - replacement 9F:80") in case a 9F:80 install ever needs it, but no release is signed with it again.

The history as recorded on 2026-10-05 follows.

The original Knurl signing keystore was not found after the 2026-09-16 computer rebuild. It is considered lost. A replacement key was generated for the migration build, so the replacement APK cannot update existing installations; users must export their data, uninstall the old app, install the replacement, and import their data.

Expected path:

`C:\Users\kth10\.android\debug.keystore`

Documented backup path:

`C:\Users\kth10\.android\knurl-signing-key-backup.keystore`

Replacement key SHA-256 fingerprint:

`9F:80:ED:DC:12:45:7E:AF:E4:71:11:3F:CB:E1:A1:E7:DD:66:25:02:6B:B5:01:18:73:62:21:FB:48:DD:B2:44`

Searches of the current computer, all of `D:\`, `D:\rebuild-20260916`, the working tree, and Git history found no matching Knurl keystore. Existing APKs do not contain the private signing key. The discovered `homeops-remote-debug.keystore` files belong to another application and must not be used.

The replacement key is currently at the canonical Android debug path and has a second local backup:

- Canonical: `C:\Users\kth10\.android\debug.keystore`
- Local backup: `C:\Users\kth10\.android\knurl-signing-key-backup.keystore`

The keystore and its password are not committed. The TrueNAS encrypted backup and Vaultwarden password entry still need to be created before any public release.

## Release Safety

The replacement key cannot update old-key installations. Users coming from the old installation must export or save a Recovery Snapshot, uninstall the old Knurl installation, install the replacement APK, and restore the snapshot. New installations and users already on the replacement key can install normally.

If the key is not found anywhere on `D:\`, it is considered lost in the 2026-09-16 computer rebuild. A replacement key cannot update existing installations; users would need a data export/recovery workflow before uninstalling and reinstalling a newly signed app.

Future signing-key backups will use a restricted TrueNAS location for the encrypted keystore file and Vaultwarden for the keystore password. Neither the keystore nor its password may be committed to GitHub.

## Build Environment

- JDK: `C:\Program Files\Eclipse Adoptium\jdk-17.0.20.101-hotspot`
- Android SDK: `C:\Program Files (x86)\Android\android-sdk`
- Installed compile/build tools: Android API 36 and Build Tools `36.0.0`
- The project pins `buildToolsVersion "36.0.0"` because Build Tools 34 is not installed on this machine.

Tester build command:

```powershell
$env:JAVA_HOME='C:\Program Files\Eclipse Adoptium\jdk-17.0.20.101-hotspot'
./gradlew.bat assembleDebug
```

The full working note is maintained in the Second Brain vault at:

`C:\Users\kth10\Second Brain\10 Home\Handoffs\knurl-gym-tracker.md`
