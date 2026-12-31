# MRS Local Android test

This project opens the local MRS web application. The APK requires the local server to be running. Web changes appear on refresh without rebuilding the APK. It does not work offline.

## Build

From this folder, run `npm install` once and `npm run build:local`. The build script uses the Android Studio JDK and the Android SDK under the current Windows user.

The APK is at `android/app/build/outputs/apk/debug/app-debug.apk`.

## Test over USB

Start the MRS local preview on port 3187. Connect the Android phone with USB debugging enabled. In PowerShell, use the Android SDK's platform-tools folder:

```powershell
& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" devices
& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" reverse tcp:3187 tcp:3187
& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" install -r .\android\app\build\outputs\apk\debug\app-debug.apk
```

Open MRS Local on the phone. Repeat the reverse command after reconnecting USB.

## Emulator

Configure the emulator address with `npm run configure:local -- http://10.0.2.2:3187` and rebuild. To return to USB testing, configure `http://127.0.0.1:3187` and rebuild.

This debug project is for local testing. No production deployment is configured.
