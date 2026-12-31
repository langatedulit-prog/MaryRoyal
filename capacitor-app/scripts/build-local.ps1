$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$studioJava = 'C:\Program Files\Android\Android Studio\jbr'
$sdk = Join-Path $env:LOCALAPPDATA 'Android\Sdk'
if (-not (Test-Path "$studioJava\bin\java.exe")) { throw 'Android Studio JDK was not found.' }
if (-not (Test-Path "$sdk\platform-tools\adb.exe")) { throw 'Android SDK was not found.' }
$env:JAVA_HOME = $studioJava
$env:ANDROID_HOME = $sdk
$env:ANDROID_SDK_ROOT = $sdk
Push-Location $root
try {
  & node scripts/prepare-native.cjs
  if ($LASTEXITCODE -ne 0) { throw 'Native preparation failed.' }
  & npx cap sync android
  if ($LASTEXITCODE -ne 0) { throw 'Capacitor sync failed.' }
  $sdkProperty = $sdk.Replace('\','/')
  Set-Content -Path 'android/local.properties' -Value "sdk.dir=$sdkProperty" -Encoding ascii
  Push-Location android
  try {
    & .\gradlew.bat assembleDebug --init-script ../scripts/local-gradle.init.gradle
    if ($LASTEXITCODE -ne 0) { throw 'Android debug build failed.' }
  } finally { Pop-Location }
  Write-Host "APK: $(Join-Path $root 'android\app\build\outputs\apk\debug\app-debug.apk')"
} finally { Pop-Location }

