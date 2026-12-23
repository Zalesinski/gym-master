# Gym Master handoff

Start with [README](README.md), [decisions](docs/decisions.md) and [phone QA](docs/phone-test.md). Keep these accurate when changing behavior. Logbook is the selected design. Always show the whole workout on one scrolling screen. The two primary destinations are Routines and Profile. Keep the application offline, fast and monochrome except for muscle highlights. No cloud, analytics, remote images, video or sharing in this iteration.

## Code map

- `web/index.html` loads classic scripts in order, so the review and journal also work from disk. No frontend framework, build step or runtime network dependencies.
- `web/catalog.js` owns stable exercise IDs, tags, modes, source rows, aliases and cues. `web/art.js` renders local offline JPEG illustrations named by ID. See [catalog](docs/catalog.md). Add the matching JPEG before shipping an exercise. Preserve old IDs for history.
- `web/model.js` contains starter routines, session snapshots, validation, dates, previous results, volume and records. Pure calculations are exercised by `tests/model.test.cjs`.
- `web/views.js` returns the screen markup and button actions. Escape any user-supplied strings with `esc`. `web/style.css` styles Logbook. `web/reorder.js` handles pointer capture, edge scrolling and arrow keys for the builder, workout and order sheet. `web/app.js` handles events, transitions, edits, sample state and persistence. Modal actions use the same event delegation as screens.
- `design.html` loads the journal in isolated demo mode. Each screen supplies sample data through `sample()`. Only the browser supports demo mode. Use the same renderers for demo and production.
- `android/src/MainActivity.java` serves an allowlist of bundled files at a synthetic HTTPS origin. It denies network, content and file loads. The only JavaScript bridge methods exposed by `JournalStore.java` are load and save. Keep untrusted navigation out of this WebView. Extend the allowlist when adding files.
- `build.ps1` calls aapt2, javac, jar, D8, zipalign and apksigner directly. Android API 26 minimum and 35 target. It prefers the ignored local toolchain under `.tools` and otherwise uses an installed SDK. Keep the application ID `app.gymmaster.journal` and local test signing identity stable. Never commit signing material or overwrite the key. Increment versionCode before handing out a new version.
- [Bundled web content](https://developer.android.com/develop/ui/views/layout/webapps/load-local-content), [bridge safety](https://developer.android.com/privacy-and-security/risks/insecure-webview-native-bridges), [backup options](https://developer.android.com/identity/data/autobackup) and [APK signing](https://developer.android.com/tools/apksigner) describe the relevant platform behavior.

## State and invariants

State v1 contains profile, routines, active session and sessions. Legacy layout is ignored. Optional profile.gender has no effect on BMI. Android stores the non-history fields as a versioned JSON object in one SQLite row in current_state. Each completed workout has a separate workouts row keyed by ID with start time and a JSON payload. Completion and editing use one transaction. Reading hydrates all workouts at launch for this single-user pilot. Screen rendering and record searches operate in memory. A future large history may warrant indexed exercise results and paged reads. Plan explicit migrations before changing persisted shapes. Unknown versions fail closed.

A routine has stable ID, name and ordered list of exercise IDs with set counts. A workout snapshots the routine name and order, its own ID, routine ID, start epoch milliseconds, local date key and elapsed seconds. Live changes never write back into the routine. Deleting a routine keeps its completed and active sessions. A history edit works on a clone and only replaces the matching workout on save. Recompute totals and prior results after edits. Preserve the active session if editing an older session.

A set contains a, b and done. For lift/body these are external kg and reps. For cardio they are minutes and optional km. For hold/time the first field is seconds/minutes respectively. Inputs may be numeric strings while editing. Only checked valid sets count. The running clock is derived from the wall clock, including background time. Android autosaves active data on inputs and changes. Routine and profile forms require Save. Browser journal data uses the localStorage key gym-master-v1. The design board never persists its sample history.

## Verify changes

Run the README commands. The Chrome suite uses a bridge stub, not Android SQLite. Rebuild the APK after web or Java changes. Refresh design screenshots with the following command and review the mobile views visually.

```powershell
node tests/preview.cjs home edit library detail work summary profile history correct body
```

Record real-device results separately. Update docs, tests, catalog count and the review board when relevant. Current open decisions concern the weight convention and record rules. Test the one-click USB updater with `update-phone.ps1 -CheckOnly` before a device install.
