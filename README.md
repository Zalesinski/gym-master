# Gym Master

An offline Android workout journal. Version 0.2.0 uses a single scrollable Logbook for every exercise in a session. The app starts with five editable routines and an empty journal. It requires no account, server or internet permission.

<p>
<img src="docs/work.png" width="245" alt="Scrollable workout with previous results">
<img src="docs/library.png" width="245" alt="Illustrated exercise search">
<img src="docs/profile.png" width="245" alt="Training history and stats">
</p>

## Try it

- Download or clone the source and open [design.html](design.html) locally to explore ten screens with disposable sample data.
- Open [web/index.html](web/index.html) to use the browser journal. Browser and Android storage are separate.
- For Android 8+ with an updated System WebView, run the build below. The private test APK is generated in `dist`. Follow the [phone test guide](docs/phone-test.md) to install and update it.
- Read [product decisions](docs/decisions.md), [exercise sources and artwork](docs/catalog.md) and [engineering notes](AGENTS.md).

**Keep the app installed to keep its data.** There is no backup or export. Use the same signing key for updates. Uninstalling or clearing storage deletes the journal.

## What’s in the app

- [Routines](docs/home.png) and the [builder](docs/edit.png) support names, planned sets and drag-and-drop ordering.
- [Search](docs/library.png) covers 75 exercises. Type into the activity, muscle and equipment selectors to narrow results. Tap a thumbnail to open the [guide](docs/detail.png).
- The [workout](docs/work.png) shows all movements, previous sets, elapsed time and volume. Drag the six dots on a movement or open Exercise order for a shorter list.
- The [recap](docs/summary.png) compares personal records, duration, volume and sets. [History](docs/history.png) supports [corrections](docs/correct.png).
- [Profile](docs/profile.png) includes a calendar and [optional settings](docs/body.png) for gender, age, height and weight.

## Run locally

No install or server is needed to open the two HTML files in this checkout. The browser journal uses local storage and needs a browser that permits it for local files. The Android app bundles those same screens with Java and SQLite.

For tests, install Node.js 20+ and Chrome. For an APK build use JDK 17, Android platform 35 and Build Tools 35.0.0. Set JAVA_HOME and ANDROID_SDK_ROOT when using a normal SDK installation. A developer checkout can also use an ignored local toolchain. The build does not use npm or require a network connection once the tools are available.

```powershell
npm.cmd ci --ignore-scripts
npm.cmd test
npm.cmd run check:ui
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\build.ps1
```

The build produces `dist/Gym-Master.apk` and verifies signatures, zip alignment, and packaged asset paths. The APK and signing key are local artifacts, excluded from version control. Preserve `.keys/gym-master-debug.keystore` privately across rebuilds. It uses a standard local debug password and is unsuitable for public distribution.

### Update a connected test phone

After the first build and USB debugging setup, double-click [update-phone.cmd](update-phone.cmd). It rebuilds from this checkout, verifies the APK and performs an in-place install on a single authorized USB device. Use `powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\update-phone.ps1 -CheckOnly` to validate the build and tools without contacting a phone.

## Current verification

Six calculation and catalog tests pass. Chrome tests cover the journal flow, simulated native storage calls, no external requests, and 20 combinations of screen and width, including separate interaction tests for drag, searchable filters, upgrade compatibility and profile settings. A physical phone or emulator run is still pending. The Java bridge, real SQLite writes, Android navigation, keyboard and device performance need that check.
