param([string]$Sdk=$env:ANDROID_SDK_ROOT,[string]$JavaHome=$env:JAVA_HOME)
$ErrorActionPreference='Stop'
Set-Location -LiteralPath $PSScriptRoot
function Invoke-JournalTool {
    param([string]$Executable, [string[]]$Arguments)
    & $Executable @Arguments
    if ($LASTEXITCODE -ne 0) { throw "$Executable failed with code $LASTEXITCODE" }
}
if (Test-Path '.tools/jdk17.0.21_1/bin/java.exe') { $JavaHome = "$PSScriptRoot/.tools/jdk17.0.21_1" }
if (Test-Path '.tools/android-15/aapt2.exe') {
    $tools = "$PSScriptRoot/.tools/android-15"
    $platform = "$PSScriptRoot/.tools/android-35/android.jar"
} else {
    $tools = "$Sdk/build-tools/35.0.0"
    $platform = "$Sdk/platforms/android-35/android.jar"
}
$java = "$JavaHome/bin/java.exe"
if (!(Test-Path $java) -or !(Test-Path $platform) -or !(Test-Path "$tools/aapt2.exe")) { throw 'Set JAVA_HOME (JDK 17) and ANDROID_SDK_ROOT (platform 35, build-tools 35.0.0).' }
$work = "$PSScriptRoot/build/" + [Guid]::NewGuid().ToString('N')
New-Item -ItemType Directory -Force -Path "$work/classes","$work/dex","$PSScriptRoot/dist" | Out-Null
Invoke-JournalTool "$tools/aapt2.exe" @('compile','--dir','android/res','-o',"$work/res.zip")
Invoke-JournalTool "$tools/aapt2.exe" @('link','--manifest','android/AndroidManifest.xml','-I',$platform,'-o',"$work/raw.apk","$work/res.zip")
Invoke-JournalTool "$JavaHome/bin/javac.exe" @('-encoding','UTF-8','--release','8','-classpath',$platform,'-d',"$work/classes",'android/src/MainActivity.java','android/src/JournalStore.java')
Invoke-JournalTool "$JavaHome/bin/jar.exe" @('cf',"$work/code.jar",'-C',"$work/classes",'.')
Invoke-JournalTool $java @('-cp',"$tools/lib/d8.jar",'com.android.tools.r8.D8','--min-api','26','--lib',$platform,'--output',"$work/dex","$work/code.jar")
# aapt2 on Windows can leave backslashes in nested asset names. jar normalizes paths.
Copy-Item -LiteralPath 'web' -Destination "$work/assets" -Recurse
Invoke-JournalTool "$JavaHome/bin/jar.exe" @('uf',"$work/raw.apk",'-C',"$work/dex",'classes.dex','-C',$work,'assets')
Invoke-JournalTool "$tools/zipalign.exe" @('-f','4',"$work/raw.apk","$work/aligned.apk")
# Local debug signing identity. Reuse it for upgrades on this tester's device.
New-Item -ItemType Directory -Force -Path "$PSScriptRoot/.keys" | Out-Null
$key = "$PSScriptRoot/.keys/gym-master-debug.keystore"
if (!(Test-Path $key)) {
    Invoke-JournalTool "$JavaHome/bin/keytool.exe" @('-genkeypair','-keystore',$key,'-alias','androiddebugkey','-keyalg','RSA','-keysize','2048','-validity','10000','-storepass','android','-keypass','android','-dname','CN=Gym Master Local Test')
}
$apk="$PSScriptRoot/dist/Gym-Master.apk"
Invoke-JournalTool $java @('-jar',"$tools/lib/apksigner.jar",'sign','--ks',$key,'--ks-pass','pass:android','--v4-signing-enabled','false','--out',$apk,"$work/aligned.apk")
Invoke-JournalTool $java @('-jar',"$tools/lib/apksigner.jar",'verify','--verbose',$apk)
Invoke-JournalTool "$tools/aapt.exe" @('dump','permissions',$apk)
Invoke-JournalTool "$tools/zipalign.exe" @('-c','4',$apk)
$entries = & "$JavaHome/bin/jar.exe" tf $apk
foreach ($file in (Get-ChildItem web -File -Recurse)) {
    $name = 'assets/' + $file.FullName.Substring(("$PSScriptRoot\web\").Length).Replace('\','/')
    if ($entries -cnotcontains $name) { throw "Missing $name in APK" }
}
Get-Item -LiteralPath $apk | Select-Object FullName,Length
