# First Android test

## Install

1. On the PC, run the build in the [README](../README.md), open the generated dist folder and locate Gym-Master.apk.
2. Connect your Android phone by USB, unlock it, choose File transfer, and copy the APK to Downloads.
3. On the phone, open Files → Downloads → Gym-Master.apk → Install. If Android asks whether Files may install apps, allow that source for this installation, then switch it off again. Leave Play Protect enabled. [Android’s installation guidance](https://support.google.com/android/answer/9457058?hl=en) explains source permissions.
4. Open Gym Master and enable airplane mode for the test. The app should show five starter routines and an empty history.

If you already use Android platform tools with an authorized USB device, `adb install -r dist/Gym-Master.apk` also installs or updates it. No developer options are needed for the Files route. The APK needs Android 8+ with a recent System WebView. This is a private test build.

## In-place updates on Windows

For this pilot, keep the same checkout and signing key. The helper uses your local code. It does not download changes from GitHub.

1. Once, install [Android platform tools](https://developer.android.com/tools/releases/platform-tools) if they are missing. The helper looks in `.tools/platform-tools`, then ANDROID_SDK_ROOT and PATH.
2. On your phone enable Developer options and USB debugging. Connect a data cable and authorize only your own PC. [Android device setup](https://developer.android.com/studio/run/device)
3. Finish the current workout or return to Routines. Double-click [update-phone.cmd](../update-phone.cmd) on the PC. This builds, verifies and installs the current working tree on one USB phone using [adb install -r](https://developer.android.com/tools/adb). It does not uninstall or reset storage. Open Gym Master again and confirm your history.
4. You can turn off USB debugging when done. If you prefer to leave it off, copy the new APK over USB and choose Update from Files.

For future automatic delivery, [Google Play internal testing](https://support.google.com/googleplay/android-developer/answer/9845334?hl=en) is an option. No Play track is configured. A move to production signing would require a data migration plan, since [Android updates check the signing certificate](https://developer.android.com/studio/publish/app-signing).

## Five-minute check

| Action | Expected result |
| --- | --- |
| Start Push day. Enter 60 kg and 8 reps, then tap the empty Done box. | Total is 480 kg. Tap it to see Chest at 480 kg. |
| Enter 62.5 kg and 8 reps on set two. Confirm it. | The total is 980 kg across two sets. The timer continues. |
| Drag a different exercise above bench press. Try Exercise order as well. | Each movement keeps its own sets. Scroll to see the whole session. |
| Lock the screen, reopen, then swipe the app away and launch it again. | Resume workout restores both sets. Elapsed time includes the time away. |
| Finish and save, leaving the other sets unchecked. | The recap shows 980 kg. Profile shows one workout and a marked calendar day. |
| Tap that calendar day, then the pencil. Change 62.5 to 65, ensure Done is checked and save. | Volume becomes 1,000 kg. There is still just one workout. |
| Start Push day again. | The original routine order is intact. Bench press shows 60 × 8 and 65 × 8 under Previous. |
| Enter 67.5 kg × 8 for one checked set and finish. | The recap shows a new bench best and a volume drop against the previous session. |
| Make a new routine with a treadmill run and a yoga pose. | Type into each filter and verify the results combine. Cardio uses minutes and optional km. Yoga uses seconds. |

Try changing gender in Profile → Settings, then reopen the app. It should persist with no change to BMI.

For a clean training history, use the [interactive demo](../design.html) for mock workouts. The phone retains every workout you finish. Discard a trial session before finishing if you do not want it recorded. There is no completed-workout deletion or export yet.

## What to report

Phone model, Android version, any keyboard overlap, how quickly you can confirm a repeated set, and which actions required more taps than expected.

Keep Gym Master installed between tests. Android local data is lost if you uninstall or clear storage. Future test APKs need the same package name and signing key for in-place upgrades. If Android reports a conflicting signature, keep the current installation and check the signing key before proceeding.
