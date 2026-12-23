param([switch]$CheckOnly)
$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot

# Prefer this checkout's Android tooling and local test signing identity.
$adb = Join-Path $PSScriptRoot '.tools/platform-tools/adb.exe'
if (!(Test-Path -LiteralPath $adb)) {
    $adb = "$env:ANDROID_SDK_ROOT/platform-tools/adb.exe"
    if (!(Test-Path -LiteralPath $adb)) {
        $command = Get-Command adb.exe -ErrorAction SilentlyContinue
        if (!$command) { throw 'Android platform-tools missing. See docs/phone-test.md.' }
        $adb = $command.Source
    }
}
& $adb version
if ($LASTEXITCODE -ne 0) { throw 'Android platform-tools failed to start.' }
if (!(Test-Path -LiteralPath '.keys/gym-master-debug.keystore')) {
    throw 'No signing key for this checkout. See docs/phone-test.md before the first build.'
}
& "$PSScriptRoot/build.ps1"
if ($CheckOnly) {
    Write-Output 'Verified the APK and adb. No device contacted.'
    return
}
# -d only targets a single USB device. Never uninstall, downgrade or clear storage.
& $adb -d get-state
if ($LASTEXITCODE -ne 0) { throw 'Connect one phone by USB, unlock it, and approve USB debugging for this computer.' }
& $adb -d install -r "$PSScriptRoot/dist/Gym-Master.apk"
if ($LASTEXITCODE -ne 0) { throw 'Install failed. Keep the existing app installed and check the signing key and version.' }
& $adb -d shell dumpsys package app.gymmaster.journal | Select-String 'versionName='
if ($LASTEXITCODE -ne 0) { throw 'Android could not report the installed version.' }
